import Link from "next/link";
import { notFound } from "next/navigation";
import { businessContact } from "@/lib/business-contact";
import { BusinessContact } from "@/components/business-contact";
import { ContactForm } from "@/components/contact-form";
import { ContentBlocks, EntryList, InteriorHero, QuoteBand } from "@/components/interior";
import { AboutNextSteps, FleetScenarios, SectionEditorial, ShippingOptions } from "@/components/section-editorial";
import { getSection, sections, services } from "@/lib/site-content";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ section: string }> };
const listingHeadings: Record<string, string> = {
  services: "Explore our services", industries: "Explore by industry", fleet: "Equipment planning guides",
  news: "Freight articles", "case-studies": "Illustrative shipment scenarios",
};

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

export async function generateMetadata({ params }: Props) {
  const { section } = await params;
  const content = getSection(section);
  if (!content) notFound();
  return pageMetadata(content.title, content.description, `/${section}`, { draft: content.draft, image: content.image });
}

export default async function SectionPage({ params }: Props) {
  const { section } = await params;
  const content = getSection(section);
  if (!content) notFound();
  const contactEmail = process.env.CONTACT_EMAIL?.trim() || businessContact.contactEmail;

  return (
    <main id="main">
      <InteriorHero {...content} path={`/${section}`} />
      {section === "contact" && (
        <section className="shell standalone-quote contact-layout">
          <div>
            <h2>How can we help?</h2>
            <p>Use this form for general questions, service inquiries, and shipment follow-ups.</p>
            <p>For a new shipment, use the freight quote form to provide your route, cargo, and timing.</p>
            <Link className="text-link" href="/quote">Go to the freight quote form</Link>
            <BusinessContact />
          </div>
          <ContactForm email={contactEmail} />
        </section>
      )}
      {content.blocks && <ContentBlocks blocks={content.blocks} accordion={section === "faq"} checklist={content.checklist} />}
      {section === "services" && <EntryList entries={services} section={section} heading={listingHeadings[section]} />}
      <SectionEditorial section={section} />
      {section !== "services" && !!content.entries?.length && <EntryList entries={content.entries} section={section} heading={listingHeadings[section]} />}
      {section === "services" && <ShippingOptions />}
      {section === "about" && <AboutNextSteps />}
      {section === "fleet" && <FleetScenarios />}
      {section === "case-studies" && <div className="shell interior-content"><Link className="text-link" href="/news">Read our freight guides</Link></div>}
      {!content.draft && <QuoteBand />}
    </main>
  );
}
