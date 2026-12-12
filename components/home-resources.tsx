import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getSection, news } from "@/lib/site-content";
import { PlanningChecklist } from "./interior";
import { Reveal } from "./reveal";

export function HomePlanning() {
  const faqs = getSection("faq")?.blocks?.slice(0, 3) ?? [];
  return (
    <section className="section light" id="shipment-planning">
      <div className="shell home-planning">
        <Reveal>
          <h2>Before the truck arrives</h2>
          <p className="lead">A shipment plan is easier to review when both locations agree on timing, access, and who will handle the freight.</p>
          <div className="home-faq">
            {faqs.map(({ heading, text }) => <details key={heading}><summary>{heading}</summary><p>{text}</p></details>)}
          </div>
          <Link className="text-link" href="/faq">See all freight FAQs <ArrowUpRight size={18} /></Link>
        </Reveal>
        <Reveal>
          <PlanningChecklist heading="What to have ready" items={[
            "Pickup and delivery locations, including any access restrictions",
            "Piece count, packed dimensions, and total shipment weight",
            "Pickup window, delivery deadline, and on-site contacts",
            "Special handling, staging, or unloading requirements",
          ]} />
        </Reveal>
      </div>
    </section>
  );
}

export function HomeResources() {
  const [featured, ...more] = news;

  return (
    <section className="shell section" id="resources">
      <Reveal className="section-intro">
        <h2>Freight planning resources</h2>
        <p>Prepare for a quote, coordinate pickup, and work through common shipment scenarios.</p>
      </Reveal>
      <div className="home-resources">
        <Reveal>
          <Link className="resource-feature" href={`/news/${featured.slug}`}>
            <div className="photo resource-photo"><Image src="/images/dock.webp" fill alt="" sizes="(max-width: 680px) 100vw, 55vw" /></div>
            <div className="resource-caption"><div><h3>{featured.title}</h3><p>{featured.description}</p></div><ArrowUpRight size={22} aria-hidden="true" /></div>
          </Link>
        </Reveal>
        <Reveal className="resource-links">
          {more.map(({ slug, title, description }) => (
            <Link href={`/news/${slug}`} key={slug}><div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight size={19} aria-hidden="true" /></Link>
          ))}
          <Link href="/case-studies"><div><h3>Shipment planning examples</h3><p>Walk through an illustrative warehouse transfer or jobsite delivery.</p></div><ArrowUpRight size={19} aria-hidden="true" /></Link>
          <Link className="text-link" href="/news">Browse all freight guides <ArrowUpRight size={18} /></Link>
        </Reveal>
      </div>
    </section>
  );
}
