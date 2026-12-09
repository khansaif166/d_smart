/* ============================================================
   D-SMART — STORE SETTINGS
   Change these values to update the whole site.
   (The website address is set in astro.config.mjs → `site`.)
   ============================================================ */
export const STORE = {
  name: "D-SMART",
  legalName: "D Smart Traders",
  tagline: "Premium Dry Fruits, Dates & Foods",
  description:
    "D-SMART (D Smart Traders), Vapi — premium dates, dry fruits, pure honey, olive oil, tea, frozen chicken snacks and Islamic products. Ask today's price on WhatsApp.",

  // WhatsApp number with country code, digits only
  whatsappNumber: "919824195735",
  whatsappDisplay: "+91 98241 95735",

  phones: ["9824195735", "9723735492"],
  email: "dsmartvapi@gmail.com",
  address: {
    street: "Flat No 001, Gr Floor, Fatima Manzil, Near Sameer Palace, Godal Nagar",
    city: "Vapi",
    district: "Valsad",
    state: "Gujarat",
    pincode: "396191",
    country: "IN",
  },
};

export const fullAddress = (a = STORE.address) =>
  `${a.street}, ${a.city}, District ${a.district}, ${a.state} – ${a.pincode}`;

/* Categories (shown as filter buttons in this order) */
export const CATEGORIES = [
  "Dates",
  "Dry Fruits",
  "Dry Fruit Sweets",
  "Honey & Oil",
  "Tea",
  "Rice & Grains",
  "Frozen Foods",
  "Islamic Products",
] as const;
export type Category = (typeof CATEGORIES)[number];

export const categorySlug = (c: string) => c.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-");

/* WhatsApp link with a pre-filled message */
export function waLink(productName?: string) {
  const msg = productName
    ? `Hello ${STORE.name}, I would like to know the current price of "${productName}". Please also share the available options.`
    : `Hello ${STORE.name}, I would like to know the current prices of your products.`;
  return `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

/* WhatsApp link with any custom message */
export const waMessage = (text: string) => `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(text)}`;

/* D-Smart return policy — shown in the scrolling top bar, the first-visit popup,
   on every product page and on /policy */
export const POLICY = {
  title: "D-Smart Policy",
  // Short line for the top bar and product pages
  short: "Pasand na aaye? Khula packet bhi wapis.",
  // The policy in the owner's words (Hinglish)
  lines: [
    "Ho sakta hai kisi cheez ko humne behtar samjha ho aur woh aapko pasand na aaye.",
    "Don't worry — khula packet bhi wapis le liya jayega.",
  ],
  // English version
  english:
    "If something we chose for you doesn't suit you, don't worry — we will take it back, even if the packet has been opened.",
};
