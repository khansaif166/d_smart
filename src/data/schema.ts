/* Structured data (JSON-LD) so Google understands the business & products */
import { STORE, fullAddress } from "./store";

export function storeSchema(site: URL, logoUrl: string) {
  const a = STORE.address;
  return {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    "@id": new URL("/#store", site).href,
    name: STORE.legalName,
    alternateName: STORE.name,
    description: STORE.description,
    url: site.href,
    logo: logoUrl,
    image: logoUrl,
    email: STORE.email,
    telephone: STORE.phones.map((n) => `+91${n}`),
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.city,
      addressRegion: a.state,
      postalCode: a.pincode,
      addressCountry: a.country,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress())}`,
    areaServed: ["Vapi", "Valsad", "Daman", "Silvassa"],
  };
}

export function breadcrumbSchema(site: URL, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: new URL(it.path, site).href,
    })),
  };
}
