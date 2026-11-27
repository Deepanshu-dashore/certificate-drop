import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://certdrop.com";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/about", "/verify", "/verify/*", "/certificate/*", "/e/*", "/llms.txt", "/llms-full.txt"],
        disallow: ["/api/", "/dashboard/", "/login"],
      },
      // Explicit rules welcoming AI discovery engines (ChatGPT, Google Gemini, Claude, Perplexity)
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "Google-Extended",
          "ClaudeBot",
          "PerplexityBot",
          "Applebot-Extended",
        ],
        allow: ["/", "/about", "/verify", "/verify/*", "/certificate/*", "/e/*", "/llms.txt", "/llms-full.txt"],
        disallow: ["/api/", "/dashboard/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
