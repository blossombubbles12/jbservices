import { ArrowRight, ArrowUpRight, Building2, ClipboardList, Clock3, Factory, Headphones, MapPin, Route, ShieldCheck, Store, Truck, Warehouse } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { OrganizationData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/metadata";
import { services } from "@/lib/site-content";
import { HomePlanning, HomeResources } from "@/components/home-resources";
import { FleetVideos } from "@/components/fleet-videos";
import { FleetGallery } from "@/components/fleet-gallery";
import { HeroSlider } from "@/components/hero-slider";
import { Reveal } from "@/components/reveal";
import { QuoteForm } from "@/components/quote-form";

export const metadata = pageMetadata("Freight Transportation & Logistics", "JB Trucking Services provides trucking, freight transportation, and logistics support.", "/");

const commitments = [
  { title: "Reliable planning", description: "Agree on pickup and delivery timing before freight moves.", icon: Clock3 },
  { title: "Safety first", description: "Review cargo and site requirements as part of shipment planning.", icon: ShieldCheck },
  { title: "Professional service", description: "Keep communication clear from your first inquiry through delivery.", icon: Headphones },
  { title: "Flexible coordination", description: "Discuss scheduling and handling needs around your shipment.", icon: Route },
  { title: "Customer commitment", description: "Account for the details your team needs to keep work moving.", icon: ClipboardList },
];

const industries = [
  { title: "Manufacturing", description: "Materials, components, and finished goods.", icon: Factory },
  { title: "Construction", description: "Materials and supplies moving to project sites.", icon: Building2 },
  { title: "Retail", description: "Inventory moving between suppliers and stores.", icon: Store },
  { title: "Distribution", description: "Freight moving through warehouses and distribution centers.", icon: Warehouse },
  { title: "Commercial businesses", description: "Shipments that support day-to-day operations.", icon: Truck },
];

const steps = [
  { title: "Request a quote", description: "Share your pickup and delivery locations, shipment details, and timeline.", icon: ClipboardList },
  { title: "Plan your transportation", description: "Review shipment requirements, scheduling, and equipment fit with our team.", icon: Route },
  { title: "Get moving", description: "Confirm the agreed plan so pickup and delivery can get underway.", icon: Truck },
];

export default function Home() {
  const quoteEmail = process.env.QUOTE_EMAIL?.trim();

  return (
    <>

      <main id="main">
        <OrganizationData />
        <HeroSlider />
        <section className="worldwide-strip">
          <div className="shell worldwide-strip-inner">
            <div><h2>Worldwide shipping</h2><p>Plan domestic and international freight with JB Trucking Services.</p></div>
            <div className="flex flex-wrap gap-3">
              <Link href="/track" className="button primary">Track a Shipment</Link>
              <Link href="/services/worldwide-shipping" className="text-link">Explore worldwide shipping</Link>
            </div>
          </div>
        </section>

        <div className="freight-bar">
          <div className="shell freight-links">
            <a href="#services"><Truck /> <span>Freight</span><ArrowUpRight size={16} /></a>
            <a href="#services"><Route /> <span>Logistics</span><ArrowUpRight size={16} /></a>
            <a href="#shipment-planning"><MapPin /> <span>Planning</span><ArrowUpRight size={16} /></a>
          </div>
        </div>

        <section className="shell section about" id="about">
          <Reveal className="about-copy">
            <h2>About us</h2>
            <p className="lead">Reliable transportation starts with understanding what you need to move.</p>
            <p>JB Trucking Services helps businesses coordinate freight transportation and logistics. We focus on professional service, clear communication, and a transportation plan that accounts for your cargo, timing, and delivery requirements.</p>
            <Link className="text-link" href="/about">Learn how we work <ArrowUpRight size={18} /></Link>
          </Reveal>
          <Reveal>
            <figure>
              <div className="photo about-photo"><Image src="/images/jb-team.webp" alt="Illustration of freight personnel in JB-branded uniforms" fill sizes="(max-width: 760px) 100vw, 48vw" /></div>
              <figcaption className="photo-caption">Illustrative JB workwear and freight coordination.</figcaption>
            </figure>
          </Reveal>
        </section>

        <section className="section light" id="services">
          <div className="shell">
            <Reveal className="section-intro">
              <h2>Our services</h2>
              <p>Move freight and coordinate pickup and delivery through one point of contact.</p>
            </Reveal>
            <div className="service-grid">
              {services.map(({ slug, title, description }, index) => {
                const contractor = slug === "military-contractor-services";
                const Icon = index === 0 ? Truck : contractor ? ClipboardList : Route;
                return (
                <Reveal key={title} className={contractor ? "service service-contractor" : index === 0 ? "service service-main" : "service service-secondary"}>
                  {contractor && <div className="photo contractor-card-photo"><Image src="/images/jb-contractor-dock.webp" alt="Illustration of a JB-branded trailer at a contractor supply warehouse" fill sizes="(max-width: 680px) 100vw, 42vw" /></div>}
                  <div className="service-card-copy">
                    <Icon size={34} strokeWidth={1.6} aria-hidden="true" />
                    <div><h3>{title}</h3><p>{description}</p></div>
                    <Link className="text-link" href={`/services/${slug}`}>{contractor ? "Explore Military Contractor Services" : "Explore service"} <ArrowUpRight size={18} /></Link>
                  </div>
                </Reveal>
              ); })}
            </div>
            <div className="services-next">
              <p>Comparing dedicated or shared trailer space, or planning a longer or shorter route?</p>
              <Link className="text-link" href="/services#planning-guides">Compare shipment options <ArrowUpRight size={18} /></Link>
            </div>
          </div>
        </section>

        <section className="section dark" id="why">
          <div className="shell reasons">
            <Reveal><h2>Why choose us?</h2></Reveal>
            <div className="reason-list">
              {commitments.map(({ title, description, icon: Icon }) => (
                <Reveal className="reason" key={title}><Icon size={23} strokeWidth={1.7} aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="shell section" id="fleet">
          <Reveal className="section-intro">
            <h2>Our fleet</h2>
            <p>Equipment availability and fit depend on your shipment. Share your cargo dimensions, weight, and loading needs so we can review the requirements together.</p><Link className="text-link" href="/fleet">Explore fleet and equipment <ArrowUpRight size={18} /></Link>
          </Reveal>
          <Reveal>
            <FleetGallery />
          </Reveal>
          <FleetVideos />
        </section>

        <section className="section light" id="industries">
          <div className="shell industries">
            <Reveal><h2>Industries we serve</h2><p className="lead">Freight transportation for the suppliers, work sites, and distribution points your business depends on.</p><Link className="text-link" href="/industries">Explore industries <ArrowUpRight size={18} /></Link><div className="photo industry-photo">
              <Image src="/images/jb-dock.webp" alt="Illustration of JB-uniformed personnel at a warehouse loading dock" fill sizes="(max-width: 680px) 100vw, 42vw" />
            </div></Reveal>
            <div className="industry-list">
              {industries.map(({ title, description, icon: Icon }) => (
                <Reveal className="industry" key={title}><Icon size={25} aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="shell section" id="process">
          <Reveal className="section-intro"><h2>How it works</h2><p>From shipment details to an agreed transportation plan.</p></Reveal>
          <ol className="steps">
            {steps.map(({ title, description, icon: Icon }, index) => (
              <li key={title}><Reveal><div className="step-marker"><Icon size={27} strokeWidth={1.65} aria-hidden="true" />{index < steps.length - 1 && <ArrowRight size={24} aria-hidden="true" />}</div><h3>{title}</h3><p>{description}</p></Reveal></li>
            ))}
          </ol>
        </section>

        <HomePlanning />
        <HomeResources />

        <section className="section quote-section" id="quote">
          <div className="shell quote-layout">
            <Reveal><h2>Get a freight quote</h2><p className="lead">Tell us what you need to move and where it needs to go.</p></Reveal>
            <QuoteForm email={quoteEmail} />
          </div>
        </section>
      </main>
    </>
  );
}
