import { PublicOnly } from "@/components/public-only";
import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/outfit";
import "./globals.css";

import { Header } from "@/components/header";
import { headerNavigation, faqLink } from "@/components/navigation";
import { Testimonials } from "@/components/testimonials";
import { testimonials } from "@/lib/testimonials";
import { Footer } from "@/components/footer";
import { indexableEnvironment, origin, siteName } from "@/lib/metadata";

export const metadata: Metadata = {
  ...(origin ? { metadataBase: new URL(origin) } : {}),
  title: { default: siteName, template: "%s | JB Trucking Services" },
  robots: { index: indexableEnvironment, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <PublicOnly>
          <Header items={[...headerNavigation, { ...faqLink, label: "FAQ" }]} />
        </PublicOnly>
        {children}
        <PublicOnly>
          <Testimonials reviews={testimonials} />
          <Footer />
        </PublicOnly>
      </body>
    </html>
  );
}
