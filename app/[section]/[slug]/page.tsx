import { notFound } from "next/navigation";
import { ContentBlocks, EntryList, InteriorHero, QuoteBand } from "@/components/interior";
import { getEntry, getSection, sections } from "@/lib/site-content";
import { DetailEditorial } from "@/components/detail-editorial";
import { detailHero } from "@/lib/detail-topics";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ section: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.entries(sections).flatMap(([section, content]) =>
    (content.entries ?? []).map(({ slug }) => ({ section, slug }))
  );
}

export async function generateMetadata({ params }: Props) {
  const { section, slug } = await params;
  const entry = getEntry(section, slug);
  if (!entry) notFound();
  return pageMetadata(entry.title, entry.description, `/${section}/${slug}`, {
    image: detailHero(slug) ?? getSection(section)?.image,
    type: section === "news" ? "article" : "website",
  });
}

export default async function DetailPage({ params }: Props) {
  const { section, slug } = await params;
  const parent = getSection(section);
  const entry = getEntry(section, slug);
  if (!parent || !entry) notFound();
  const related = parent.entries?.filter((item) => item.slug !== slug).slice(0, 2) ?? [];

  return (
    <main id="main">
      <InteriorHero title={entry.title} description={entry.description} parent={{ href: `/${section}`, label: parent.title }} image={detailHero(slug) ?? parent.image} path={`/${section}/${slug}`} />
      <ContentBlocks blocks={entry.blocks} checklist={entry.checklist} />
      <DetailEditorial key={slug} slug={slug} />
      <QuoteBand service={entry.service} />
      {related.length > 0 && <EntryList section={section} entries={related} heading={section === "news" ? "More freight guides" : "Related pages"} />}
    </main>
  );
}
