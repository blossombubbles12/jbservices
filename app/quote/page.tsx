import Link from "next/link";
import { InteriorHero, PlanningChecklist } from "@/components/interior";
import { QuoteForm } from "@/components/quote-form";
import { pageMetadata } from "@/lib/metadata";
import { services } from "@/lib/site-content";

const title = "Get a freight quote";
const description = "Share your route, shipment details, and timeline to prepare a quote request.";
export const metadata = pageMetadata(title, description, "/quote");

export default async function QuotePage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const selected = services.find((item) => item.slug === service)?.title;
  return (
    <main id="main">
      <InteriorHero title={title} description={description} path="/quote" />
      <div className="shell standalone-quote">
        <div>
          <PlanningChecklist heading="Before you start" items={["Pickup and delivery locations", "Preferred dates and appointment windows", "Packed dimensions, piece count, and total weight", "Special access or handling requirements"]} />
          <Link className="text-link" href="/news/freight-quote-checklist">Read the quote checklist</Link>
        </div>
        <QuoteForm key={selected} email={process.env.QUOTE_EMAIL?.trim()} service={selected} />
      </div>
    </main>
  );
}
