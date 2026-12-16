import { getSection } from "@/lib/site-content";

export type SiteLink = { label: string; href: string };
export type NavigationItem = SiteLink & { children?: SiteLink[] };

const mainLinks: SiteLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Fleet", href: "/fleet" },
  { label: "Industries", href: "/industries" },
  { label: "Track", href: "/track" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const navigation: NavigationItem[] = mainLinks.map((link) => {
  const section = getSection(link.href.slice(1));
  const children = section?.entries?.map(({ slug, title }) => ({
    label: title,
    href: `${link.href}/${slug}`,
  }));

  return children?.length ? { ...link, children } : link;
});

export const headerNavigation = navigation.filter(({ href }) => href !== "/case-studies");

export const faqLink = { label: "Frequently Asked Questions", href: "/faq" };
export const quoteLink = { label: "Get a Quote", href: "/quote" };
export const policyLinks: SiteLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
];
