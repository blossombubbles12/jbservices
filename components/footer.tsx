import Link from "next/link";
import { BusinessContact } from "./business-contact";
import { Brand } from "./header";
import { faqLink, navigation, policyLinks, quoteLink } from "./navigation";

const pageGroups = navigation.filter(({ children }) => children?.length);
const companyLinks = navigation.filter(({ children }) => !children?.length);
const groups = [
  { label: "Company", links: [...companyLinks, faqLink, quoteLink] },
  ...pageGroups.map(({ label, href, children }) => ({
    label,
    links: [{ label: `${label} overview`, href }, ...(children ?? [])],
  })),
];

export function Footer() {
  const email = process.env.CONTACT_EMAIL?.trim() || process.env.QUOTE_EMAIL?.trim();
  const socials = [
    { label: "LinkedIn", url: process.env.LINKEDIN_URL },
    { label: "Facebook", url: process.env.FACEBOOK_URL },
  ].filter(({ url }) => url?.startsWith("https://"));

  return (
    <footer className="site-footer">
      <div className="shell footer-brand-row">
        <div><Brand /><p>Trucking, freight transportation, and logistics support for businesses.</p></div>
        <div>
          <BusinessContact email={email} />
          {socials.length > 0 && <div className="footer-contact">{socials.map(({ label, url }) => <a key={label} href={url}>{label}</a>)}</div>}
        </div>
      </div>
      <nav className="shell footer-directory" aria-label="Footer navigation">
        {groups.map(({ label, links }) => (
          <div key={label}>
            <h2>{label}</h2>
            <ul>{links.map(({ label: text, href }) => <li key={href}><Link href={href}>{text}</Link></li>)}</ul>
          </div>
        ))}
      </nav>
      <div className="shell footer-bottom">
        <small>© {new Date().getFullYear()} JB Trucking Services</small>
        <div className="flex flex-wrap gap-x-5 gap-y-2">{policyLinks.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}<a href="#main">Back to top ↑</a></div>
      </div>
    </footer>
  );
}
