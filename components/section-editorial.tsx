import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { brandPhotography } from "@/lib/detail-topics";
import { editorialBySection, shippingGuides } from "@/lib/service-guides";
import { EntryList } from "./interior";
import { Reveal } from "./reveal";

export function SectionEditorial({ section }: { section: string }) {
  const editorial = editorialBySection[section];
  if (!editorial) return null;

  return (
    <section className="editorial-section light">
      <div className="shell editorial-layout">
        <Reveal className="editorial-intro"><h2>{editorial.title}</h2><p className="lead">{editorial.intro}</p></Reveal>
        <Reveal>
          <figure>
            <div className="photo editorial-photo">
              <Image src={editorial.image.src} alt={editorial.image.alt} fill sizes="(max-width: 760px) 100vw, 45vw" />
            </div>
            <figcaption>{editorial.image.caption}</figcaption>
          </figure>
        </Reveal>
        <div className="editorial-text">
          {editorial.blocks.map(({ heading, text }) => <Reveal key={heading}><h3>{heading}</h3><p>{text}</p></Reveal>)}
        </div>
      </div>
    </section>
  );
}

export function ShippingOptions() {
  return (
    <div id="planning-guides">
      <EntryList section="services" entries={shippingGuides} heading="Compare shipment options" />
    </div>
  );
}

export function AboutNextSteps() {
  return (
    <section className="shell interior-content about-next-steps">
      <h2>Explore how we can help</h2>
      <ul className="entry-list">
        <li><Link href="/services"><div><h3>Freight and logistics services</h3><p>See what to discuss for transportation, delivery coordination, or recurring shipments.</p></div><ArrowUpRight aria-hidden="true" /></Link></li>
        <li><Link href="/fleet"><div><h3>Fleet and equipment planning</h3><p>Check which cargo and site details affect equipment fit.</p></div><ArrowUpRight aria-hidden="true" /></Link></li>
        <li><Link href="/case-studies"><div><h3>Shipment planning examples</h3><p>See how different freight requirements shape a warehouse transfer or a jobsite delivery.</p></div><ArrowUpRight aria-hidden="true" /></Link></li>
      </ul>
    </section>
  );
}

const fleetChecks = [
  { title: "Dock-to-dock transfer", detail: "For freight moving between two warehouses, confirm that both locations can load and unload the trailer. Share dock appointment numbers, carrier entrances, staging rules, and the contacts who can resolve a timing change." },
  { title: "Delivery without a dock", detail: "Describe how the receiver will reach the freight and who provides unloading equipment. A site with ground-level receiving may need a different arrangement from the point of origin, even when the cargo stays the same." },
  { title: "Long or irregular pieces", detail: "Measure each unusual piece with its packaging and provide its weight and required orientation. Identify which pieces cannot be stacked and whether the receiver needs them unloaded in a specific order." },
];

export function FleetScenarios() {
  return (
    <section className="shell interior-content">
      <figure className="fleet-dock-figure">
        <div className="photo fleet-photo"><Image src={brandPhotography.dock.src} alt={brandPhotography.dock.alt} fill sizes="(max-width: 1240px) 100vw, 1200px" /></div>
        <figcaption className="photo-caption">{brandPhotography.dock.caption}</figcaption>
      </figure>
      <h2>Equipment questions by shipment</h2>
      <p className="lead fleet-scenario-intro">Use the scenario that matches your delivery to gather the details that affect truck and trailer fit.</p>
      <div className="fleet-scenarios">
        {fleetChecks.map(({ title, detail }) => <details key={title}><summary>{title}</summary><p>{detail}</p></details>)}
      </div>
    </section>
  );
}
