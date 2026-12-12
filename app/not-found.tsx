import Link from "next/link";
import { InteriorHero } from "@/components/interior";

export default function NotFound() {
  return (
    <main id="main">
      <InteriorHero title="Page not found" description="The page may have moved. Visit the homepage or browse our freight services." />
      <div className="shell interior-content"><Link href="/services" className="button primary">Browse services</Link></div>
    </main>
  );
}
