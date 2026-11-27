import { getOrCreateDemoUser, hashPassword, setOrganizerSession } from "@/lib/auth";
import dbConnect from "@/lib/db";
import { User } from "@/lib/models";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    const { email, name, password, gid, googleAmbassadorGid, isDemo, isRegisterMode } = body;

    let user;

    if (isDemo) {
      user = await getOrCreateDemoUser();
    } else {
      if (!email || !password) {
        return NextResponse.json(
          { error: "Email and Password are required." },
          { status: 400 }
        );
      }

      const cleanEmail = email.trim().toLowerCase();
      const rawGid = (gid || googleAmbassadorGid || "").trim();
      const finalGid = rawGid.length > 0 ? rawGid : undefined;
      const hashedPassword = hashPassword(password);

      // Check if user already exists
      const existingUser = await User.findOne({ email: cleanEmail });

      if (isRegisterMode) {
        // --- SIGN UP / REGISTRATION FLOW ---
        if (existingUser) {
          return NextResponse.json(
            { error: "An account with this email already exists. Please sign in instead." },
            { status: 409 }
          );
        }

        if (!name || !name.trim()) {
          return NextResponse.json(
            { error: "Full Name is required to create a new ambassador profile." },
            { status: 400 }
          );
        }

        if (password.length < 6) {
          return NextResponse.json(
            { error: "Password must be at least 6 characters long." },
            { status: 400 }
          );
        }

        // If GID is provided, check if it's already used by someone else
        if (finalGid) {
          const gidExists = await User.findOne({ gid: finalGid });
          if (gidExists) {
            return NextResponse.json(
              { error: `The Ambassador GID "${finalGid}" is already registered by another organizer.` },
              { status: 400 }
            );
          }
        }

        const newUserData: any = {
          name: name.trim(),
          email: cleanEmail,
          password: hashedPassword,
          avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name.trim())}`,
        };

        // Only attach gid if non-empty so MongoDB sparse index skips undefined
        if (finalGid) {
          newUserData.gid = finalGid;
        }

        user = await User.create(newUserData);
      } else {
        // --- SIGN IN FLOW ---
        if (!existingUser) {
          return NextResponse.json(
            { error: "No account found with this email. Please check your spelling or switch to Sign Up." },
            { status: 404 }
          );
        }

        if (existingUser.password !== hashedPassword) {
          return NextResponse.json(
            { error: "Incorrect password. Please verify your credentials and try again." },
            { status: 401 }
          );
        }

        user = existingUser;

        // If user logs in and also submitted a new GID
        if (finalGid && finalGid !== user.gid) {
          const gidExists = await User.findOne({ gid: finalGid, _id: { $ne: user._id } });
          if (gidExists) {
            return NextResponse.json(
              { error: `The Ambassador GID "${finalGid}" is already registered by another organizer.` },
              { status: 400 }
            );
          }
          user.gid = finalGid;
          await user.save();
        }
      }
    }

    // Set cookie session
    await setOrganizerSession({
      id: user._id.toString(),
      email: user.email,
      name: user.name,
      avatar: user.avatar,
      gid: user.gid,
    });

    return NextResponse.json({
      success: true,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        gid: user.gid,
      },
    });
  } catch (error: any) {
    console.error("Login API error:", error);
    if (error.code === 11000) {
      if (error.keyPattern?.gid) {
        return NextResponse.json(
          { error: "This Ambassador GID is already in use by another organizer." },
          { status: 400 }
        );
      }
      if (error.keyPattern?.email) {
        return NextResponse.json(
          { error: "An account with this email already exists." },
          { status: 400 }
        );
      }
    }
    return NextResponse.json(
      { error: "Internal Server Error: " + error.message },
      { status: 500 }
    );
  }
}
