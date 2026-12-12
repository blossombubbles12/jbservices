import type { MetadataRoute } from "next";
import { indexableEnvironment, origin } from "@/lib/metadata";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(indexableEnvironment && origin ? { sitemap: new URL("/sitemap.xml", origin).href } : {}),
  };
}
