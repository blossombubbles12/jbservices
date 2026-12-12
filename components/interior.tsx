import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { BreadcrumbData } from "./structured-data";
import type { Checklist, ContentBlock, Entry } from "@/lib/site-content";
import { quoteHref } from "@/lib/site-content";

type HeroProps = {
  title: string;
  description: string;
  path?: string;
  parent?: { href: string; label: string };
  image?: { src: string; alt: string };
};

export function InteriorHero({ title, description, parent, image, path }: HeroProps) {
  return (
    <div className="interior-hero">
      {path && <BreadcrumbData crumbs={[...(parent ? [{ title: parent.label, href: parent.href }] : []), { title, href: path }]} />}
      <div className="shell">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link><ChevronRight size={14} aria-hidden="true" />
          {parent && <><Link href={parent.href}>{parent.label}</Link><ChevronRight size={14} aria-hidden="true" /></>}
          <span aria-current="page">{title}</span>
        </nav>
        <div className={image ? "interior-intro with-image" : "interior-intro"}>
          <div><h1>{title}</h1><p className="lead">{description}</p></div>
          {image && (
            <div className="photo interior-image">
              <Image src={image.src} alt={image.alt} fill preload sizes="(max-width: 680px) 100vw, 48vw" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ContentBlocks({ blocks, accordion, checklist }: { blocks: ContentBlock[]; accordion?: boolean; checklist?: Checklist }) {
  return (
    <div className={`shell interior-content${checklist ? " interior-with-checklist" : ""}`}>
      <div>
        {blocks.map(({ heading, text }) =>
          accordion ? (
            <details key={heading}><summary>{heading}</summary><p>{text}</p></details>
          ) : (
            <section className="content-block" key={heading}><h2>{heading}</h2><p>{text}</p></section>
          )
        )}
      </div>
      {checklist && <PlanningChecklist {...checklist} />}
    </div>
  );
}

export function PlanningChecklist({ heading, items }: Checklist) {
  return (
    <aside className="planning-checklist">
      <h2>{heading}</h2>
      <ul>{items.map((item) => <li key={item}><Check size={18} aria-hidden="true" /><span>{item}</span></li>)}</ul>
    </aside>
  );
}

export function EntryList({ entries, section, heading }: { entries: Entry[]; section: string; heading: string }) {
  return (
    <section className="shell interior-content">
      <h2>{heading}</h2>
      <ul className="entry-list">
        {entries.map(({ slug, title, description }) => (
          <li key={slug}>
            <Link href={`/${section}/${slug}`}>
              <div><h3>{title}</h3><p>{description}</p></div>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function QuoteBand({ service }: { service?: string }) {
  return (
    <section className="interior-cta">
      <div className="shell">
        <h2>Tell us what you need to move.</h2>
        <Link className="button primary" href={quoteHref(service)}>Get a Quote <ArrowUpRight size={18} /></Link>
      </div>
    </section>
  );
}
