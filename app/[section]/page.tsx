import Link from "next/link";
import { notFound } from "next/navigation";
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
  const contactEmail = process.env.CONTACT_EMAIL?.trim() || process.env.QUOTE_EMAIL?.trim();

  return (
    <main id="main">
      <InteriorHero {...content} path={`/${section}`} />
      {content.blocks && <ContentBlocks blocks={content.blocks} accordion={section === "faq"} checklist={content.checklist} />}
      {section === "services" && <EntryList entries={services} section={section} heading={listingHeadings[section]} />}
      <SectionEditorial section={section} />
      {section !== "services" && !!content.entries?.length && <EntryList entries={content.entries} section={section} heading={listingHeadings[section]} />}
      {section === "services" && <ShippingOptions />}
      {section === "about" && <AboutNextSteps />}
      {section === "fleet" && <FleetScenarios />}
      {section === "contact" && contactEmail && (
        <div className="shell interior-content"><h2>Email us</h2><a className="text-link" href={`mailto:${contactEmail}`}>{contactEmail}</a></div>
      )}
      {section === "case-studies" && <div className="shell interior-content"><Link className="text-link" href="/news">Read our freight guides</Link></div>}
      {!content.draft && <QuoteBand />}
    </main>
  );
}
