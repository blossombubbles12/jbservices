import type { Metadata } from "next";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
const configuredOrigin = process.env.SITE_URL?.trim() || (productionHost && `https://${productionHost}`);

function resolveOrigin(value: string) {
  const url = new URL(value);
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("SITE_URL must be an HTTP(S) origin, such as https://www.example.com.");
  }
  return url.origin;
}

export const origin = configuredOrigin ? resolveOrigin(configuredOrigin) : undefined;
export const indexableEnvironment = Boolean(origin) && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");
export const siteName = "JB Trucking Services";
export const defaultSocialImage = "/images/jb-highway.webp";

type PageOptions = {
  draft?: boolean;
  type?: "website" | "article";
  image?: { src: string; alt: string };
};

export function pageMetadata(title: string, description: string, pathname: string, options: PageOptions = {}): Metadata {
  const socialTitle = `${title} | ${siteName}`;
  const image = options.image ?? { src: defaultSocialImage, alt: "Illustrative semi-truck traveling on an American highway" };
  const index = indexableEnvironment && !options.draft;

  return {
    title,
    description,
    ...(origin ? { alternates: { canonical: pathname } } : {}),
    robots: { index, follow: true },
    openGraph: {
      title: socialTitle,
      description,
      siteName,
      locale: "en_US",
      type: options.type ?? "website",
      ...(origin ? { url: pathname, images: [{ url: image.src, alt: image.alt }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      ...(origin ? { images: [{ url: image.src, alt: image.alt }] } : {}),
    },
  };
}
