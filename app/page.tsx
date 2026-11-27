"use strict";

export const dynamic = "force-dynamic";

import { getOrganizerSession } from "@/lib/auth";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import HeroClient from "./components/HeroClient";

export default async function HomePage() {
  const session = await getOrganizerSession();

  return (
    <div className="flex-1 bg-slate-50 dark:bg-zinc-950 min-h-screen flex flex-col justify-between">
      {/* Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-zinc-800/60 dark:bg-zinc-950/85">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <img
              src="/logo-dark.png"
              alt="CertDrop Logo"
              className="h-9 w-auto object-contain"
            />
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              href="/about"
              className="text-sm font-medium text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
            >
              About
            </Link>
            <Link
              href="/verify"
              className="text-sm font-medium text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
            >
              Verify Certificate
            </Link>
            <Link
              href={session ? "/dashboard" : "/login"}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-all active:scale-[0.98]"
            >
              {session ? "Organizer Dashboard" : "Sign In"}
              <ChevronRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="flex-1">
        <HeroClient hasSession={!!session} />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:text-zinc-500">
          <div>
            © {new Date().getFullYear()} CertDrop. Designed for community leaders, hackathons, and student chapters.
          </div>
          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-slate-700 dark:hover:text-zinc-300">Home</Link>
            <span className="text-slate-300 dark:text-zinc-800">•</span>
            <Link href="/about" className="hover:text-slate-700 dark:hover:text-zinc-300">About</Link>
            <span className="text-slate-300 dark:text-zinc-800">•</span>
            <Link href="/verify" className="hover:text-slate-700 dark:hover:text-zinc-300">Verification Registry</Link>
            <span className="text-slate-300 dark:text-zinc-800">•</span>
            <Link href={session ? "/dashboard" : "/login"} className="hover:text-slate-700 dark:hover:text-zinc-300">Ambassador Portal</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
