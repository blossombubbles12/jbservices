import type { MetadataRoute } from "next";
import { indexableEnvironment, origin } from "@/lib/metadata";
import { sections } from "@/lib/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexableEnvironment || !origin) return [];
  const paths = ["/", "/quote", "/track", ...Object.entries(sections).flatMap(([section, content]) =>
    content.draft ? [] : [`/${section}`, ...(content.entries ?? []).map(({ slug }) => `/${section}/${slug}`)]
  )];
  return paths.map((path) => ({ url: new URL(path, origin).href }));
}
