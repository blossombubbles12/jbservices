import { businessContact, directionsUrl, whatsappUrl } from "@/lib/business-contact";

export function BusinessContact() {
  const { street, city, state, postalCode, main, mobile } = businessContact;

  return (
    <address className="business-contact">
      <a className="business-address" href={directionsUrl}>
        <span>{street}</span>
        <span>{city}, {state} {postalCode}</span>
        <span className="direction-label">Get directions <span aria-hidden="true">↗</span></span>
      </a>
      <a href={`tel:${main.number}`}>Main phone {main.display}</a>
      <a href={`tel:${mobile.number}`}>Mobile {mobile.display}</a>
      <a href={whatsappUrl}>Message on WhatsApp <span aria-hidden="true">↗</span></a>
      {[businessContact.infoEmail, businessContact.contactEmail].map((email) => <a key={email} href={`mailto:${email}`}>{email}</a>)}
    </address>
  );
}
