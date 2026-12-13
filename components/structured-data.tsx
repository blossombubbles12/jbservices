import { businessContact } from "@/lib/business-contact";
import { origin, siteName } from "@/lib/metadata";

const context = "https://schema.org";

export function JsonLd({ value }: { value: Record<string, unknown> }) {
  // Keep the JSON inside its script element even when content contains HTML.
  const json = JSON.stringify({ "@context": context, ...value }).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function OrganizationData() {
  if (!origin) return null;
  const url = new URL("/", origin).href;
  const sameAs = [process.env.LINKEDIN_URL, process.env.FACEBOOK_URL].filter((value) => value?.startsWith("https://"));

  return <JsonLd value={{
    "@type": "Organization",
    "@id": `${url}#organization`,
    name: siteName,
    url,
    logo: new URL("/icon.svg", origin).href,
    telephone: businessContact.main.number,
    address: {
      "@type": "PostalAddress",
      streetAddress: businessContact.street,
      addressLocality: businessContact.city,
      addressRegion: businessContact.state,
      postalCode: businessContact.postalCode,
      addressCountry: businessContact.country,
    },
    ...(sameAs.length ? { sameAs } : {}),
  }} />;
}

type Crumb = { title: string; href: string };

export function BreadcrumbData({ crumbs }: { crumbs: Crumb[] }) {
  if (!origin) return null;

  return <JsonLd value={{
    "@type": "BreadcrumbList",
    itemListElement: [{ title: "Home", href: "/" }, ...crumbs].map(({ title, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: title,
      item: new URL(href, origin).href,
    })),
  }} />;
}
