import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content";

// Search engines and AI assistants are all welcome: the goal is for women
// to find the mentorship on Google and when they ask ChatGPT, Claude,
// Perplexity or Gemini. The AI crawlers are listed by name to make that explicit.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
