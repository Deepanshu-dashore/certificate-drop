import { MetadataRoute } from "next";
import dbConnect from "@/lib/db";
import { Event } from "@/lib/models";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://certdrop.com";

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/verify`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  try {
    await dbConnect();
    const publishedEvents = await Event.find({ status: "published" })
      .select("slug updatedAt")
      .limit(500)
      .lean();

    const eventRoutes: MetadataRoute.Sitemap = publishedEvents.map((event: any) => ({
      url: `${baseUrl}/certificate/official/${event.slug}`,
      lastModified: event.updatedAt || new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    }));

    return [...staticRoutes, ...eventRoutes];
  } catch (error) {
    console.error("Failed to fetch dynamic events for sitemap:", error);
    return staticRoutes;
  }
}
