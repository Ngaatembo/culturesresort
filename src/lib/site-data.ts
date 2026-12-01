/**
 * Single source of truth for editable site content.
 *
 * Verified business facts are marked VERIFIED and must not be changed
 * without confirmation from the owner. Everything else is a clearly
 * labelled placeholder that the owner can replace from the dashboard.
 */

export const business = {
  // VERIFIED
  name: "Cultures Resort",
  addressLine: "Corner Chiremba Road & Southey Road, Hillside, Harare, Zimbabwe",
  addressShort: "Cnr Chiremba & Southey Rd, Hillside, Harare",
  phoneDisplay: "+263 77 295 1308",
  phoneHref: "tel:+263772951308",
  phoneDisplay2: "+263 78 213 5257",
  phoneHref2: "tel:+263782135257",
  /** Same number as the phone line until a separate WhatsApp number is supplied. */
  whatsappNumber: "263772951308",
  whatsappHref: "https://wa.me/263772951308",
  email: "culturesresort@gmail.com",
  emailAlt: "culturesresortzimbabwe@gmail.com",
  /** VERIFIED — exact GPS pin for the venue, confirmed by the owner. */
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Cultures+Resort%2C+Hillside%2C+Harare&query_place_id=ChIJMTkSNeOlMRkRoK7kK4kZYbE",
  mapsEmbedHref: "https://www.google.com/maps?q=-17.8362078,31.0696115&output=embed",
  /** VERIFIED — the restaurant's real, live TripAdvisor listing. */
  tripadvisorHref:
    "https://www.tripadvisor.com/Restaurant_Review-g293760-d26802869-Reviews-Cultures_Resort-Harare_Harare_Province.html",
  /** VERIFIED — deep-links straight to the Google reviews list (not the map/place page) for the "Read our Google reviews" CTA specifically. */
  googleReviewsHref: "https://search.google.com/local/reviews?placeid=ChIJMTkSNeOlMRkRoK7kK4kZYbE",
} as const;

/**
 * Social links shown in the Trust & Reviews section and footer.
 *
 * IMPORTANT: leave a field `null` until the owner confirms the real,
 * official URL. Never fill these with a guessed or constructed handle —
 * a wrong social link is worse than no link. The UI hides any button
 * whose value here is null rather than rendering a placeholder/fake one.
 */
export const socialLinks: {
  facebook: string | null;
  instagram: string | null;
  tiktok: string | null;
  x: string | null;
} = {
  facebook: "https://www.facebook.com/100057503797633",
  instagram: "https://www.instagram.com/culturesresort/",
  tiktok: "https://www.tiktok.com/@culturesresort_hillside2",
  x: "https://x.com/choma_nyama",
};

/**
 * Prefilled WhatsApp openers. Editable from the dashboard — they only ask
 * questions, they never promise availability, pricing or a placed order.
 */
export const whatsappMessages = {
  general: "Hello Cultures Resort, I'd like to ask about visiting. ",
  menu: "Hello Cultures Resort, I'd like to ask what's on the menu today and the prices. ",
  reservation: "Hello Cultures Resort, I'd like to ask about booking a table. ",
  event: "Hello Cultures Resort, I'd like to ask about hosting an event with you. ",
  order: "Hello Cultures Resort, I'd like to ask about the following items: ",
} as const;

/** Builds a one-tap WhatsApp link with a prefilled message. */
export function whatsappLink(
  message: string = whatsappMessages.general,
  number: string = business.whatsappNumber,
) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** VERIFIED — client-confirmed operating hours: 10am–10pm daily. */
export const openingHours = [
  { day: "Monday", hours: "10:00 AM – 10:00 PM" },
  { day: "Tuesday", hours: "10:00 AM – 10:00 PM" },
  { day: "Wednesday", hours: "10:00 AM – 10:00 PM" },
  { day: "Thursday", hours: "10:00 AM – 10:00 PM" },
  { day: "Friday", hours: "10:00 AM – 10:00 PM" },
  { day: "Saturday", hours: "10:00 AM – 10:00 PM" },
  { day: "Sunday", hours: "10:00 AM – 10:00 PM" },
];

export type ImageKey =
  | "garden"
  | "food"
  | "craft"
  | "drums"
  | "gardenGuestsDaytime"
  | "fireRibsFlame"
  | "sadzaGreensMoody"
  | "cocktailLayered"
  | "ricePotjiePot";

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  featured?: boolean;
  available?: boolean;
  /** Placeholder photography key — owner replaces with their own image. */
  imageKey?: ImageKey;
};

export type MenuCategory = {
  slug: string;
  title: string;
  intro: string;
  imageKey: ImageKey;
  items: MenuItem[];
};

/**
 * Kitchen menu structure only. Dish names and prices are placeholders for
 * the owner's real menu — nothing is invented, prices read "On request".
 */
export const menu: MenuCategory[] = [
  {
    slug: "to-begin",
    title: "To Begin",
    intro: "Small plates to share while the fire settles.",
    imageKey: "food",
    items: [
      {
        name: "Starter one",
        description: "Add the dish description here.",
        price: "On request",
        featured: true,
      },
      { name: "Starter two", description: "Add the dish description here.", price: "On request" },
      { name: "Starter three", description: "Add the dish description here.", price: "On request" },
    ],
  },
  {
    slug: "traditional-plates",
    title: "Traditional Plates",
    intro: "The heart of the kitchen — slow cooking, wood smoke, patience.",
    imageKey: "food",
    items: [
      {
        name: "Traditional plate one",
        description: "Add the dish description here.",
        price: "On request",
        featured: true,
      },
      {
        name: "Traditional plate two",
        description: "Add the dish description here.",
        price: "On request",
      },
      {
        name: "Traditional plate three",
        description: "Add the dish description here.",
        price: "On request",
      },
      {
        name: "Traditional plate four",
        description: "Add the dish description here.",
        price: "On request",
      },
    ],
  },
  {
    slug: "from-the-fire",
    title: "From The Fire",
    intro: "Grilled over open flame in the garden.",
    imageKey: "garden",
    items: [
      {
        name: "Grill one",
        description: "Add the dish description here.",
        price: "On request",
        featured: true,
      },
      { name: "Grill two", description: "Add the dish description here.", price: "On request" },
      { name: "Grill three", description: "Add the dish description here.", price: "On request" },
    ],
  },
  {
    slug: "sides",
    title: "Sides & Relishes",
    intro: "Served family style.",
    imageKey: "food",
    items: [
      { name: "Side one", description: "Add the dish description here.", price: "On request" },
      { name: "Side two", description: "Add the dish description here.", price: "On request" },
      { name: "Side three", description: "Add the dish description here.", price: "On request" },
    ],
  },
  {
    slug: "snacks",
    title: "Snacks & Platters",
    intro: "Lighter bites for the long afternoons.",
    imageKey: "craft",
    items: [
      { name: "Snack one", description: "Add the dish description here.", price: "On request" },
      { name: "Snack two", description: "Add the dish description here.", price: "On request" },
      {
        name: "Sharing platter",
        description: "Add the platter description here.",
        price: "On request",
      },
    ],
  },
];

/**
 * Beverage list structure. Same rule as the kitchen menu — the names and
 * prices below are placeholders for the restaurant's own drinks list.
 */
export const beverages: MenuCategory[] = [
  {
    slug: "traditional-drinks",
    title: "Traditional Drinks",
    intro: "Recipes carried through generations, served cold.",
    imageKey: "craft",
    items: [
      {
        name: "Traditional drink one",
        description: "Add the drink description here.",
        price: "On request",
        featured: true,
      },
      {
        name: "Traditional drink two",
        description: "Add the drink description here.",
        price: "On request",
      },
      {
        name: "Traditional drink three",
        description: "Add the drink description here.",
        price: "On request",
      },
    ],
  },
  {
    slug: "juices-shakes",
    title: "Juices & Shakes",
    intro: "Fresh, poured to order.",
    imageKey: "food",
    items: [
      { name: "Juice one", description: "Add the drink description here.", price: "On request" },
      { name: "Juice two", description: "Add the drink description here.", price: "On request" },
      { name: "Shake one", description: "Add the drink description here.", price: "On request" },
    ],
  },
  {
    slug: "hot-drinks",
    title: "Hot Drinks",
    intro: "For cool Harare evenings.",
    imageKey: "drums",
    items: [
      {
        name: "Hot drink one",
        description: "Add the drink description here.",
        price: "On request",
      },
      {
        name: "Hot drink two",
        description: "Add the drink description here.",
        price: "On request",
      },
    ],
  },
  {
    slug: "soft-drinks",
    title: "Soft Drinks & Water",
    intro: "Chilled and simple.",
    imageKey: "garden",
    items: [
      {
        name: "Soft drink one",
        description: "Add the drink description here.",
        price: "On request",
      },
      {
        name: "Still or sparkling water",
        description: "Add the description here.",
        price: "On request",
      },
    ],
  },
];

export const menuSections = [
  { key: "food", label: "Food", categories: menu },
  { key: "beverages", label: "Beverages", categories: beverages },
] as const;

export const experiences = [
  {
    title: "The Garden",
    headline: "Outside is where we belong.",
    body: "Tables set beneath mature trees, lanterns in the branches, open air and shade. Seating is spread across the grounds so groups can gather without crowding.",
    imageKey: "garden",
  },
  {
    title: "Open Fire Cooking",
    body: "Much of the kitchen happens outdoors, over flame and coals, where guests can see and smell what is being prepared.",
    imageKey: "food",
  },
  {
    title: "African Art & Décor",
    body: "Carved wood, woven fibre, clay and hand-dyed cloth are part of the building itself rather than decoration hung on a wall.",
    imageKey: "craft",
  },
  {
    title: "Family & Friends",
    headline: "Bring your people.",
    body: "Long tables, open air, good food and room to stay awhile.",
    imageKey: "gardenGuestsDaytime",
  },
] satisfies Array<{ title: string; headline?: string; body: string; imageKey: ImageKey }>;

/** The kinds of gathering guests can enquire about — hosted at Cultures Resort
 * or catered off-site, wherever the guest needs it. Nothing is promised here. */
export const eventTypes = [
  "Birthday or celebration",
  "Family gathering",
  "Friends' outing",
  "Business lunch or team function",
  "Wedding",
  "Roora / traditional ceremony",
  "Cultural event",
  "Off-site catering (at your venue)",
  "Something else",
] as const;

/** Optional extras a guest can flag in an enquiry — the team confirms each one. */
export const eventRequirements = [
  "Reserved seating area",
  "Set menu for the group",
  "Cake or own décor",
  "Music or performance",
  "Children in the party",
  "Accessibility needs",
] as const;

/**
 * Practical visiting details, shown on Menu/Events pages. Sourced from a
 * mix of the owner's direct confirmation (parking, group capacity),
 * current public listings/reviews (vegetarian options, payments,
 * takeout/delivery, wheelchair access — per the restaurant's TripAdvisor
 * listing) — the two still genuinely unconfirmed facts (exact advance-
 * notice window, exact max group size beyond the confirmed 200) are
 * deliberately phrased as "on request" / "recommended" rather than given
 * invented numbers. All editable from the dashboard.
 */
export const visitDetails = [
  { label: "Parking", value: "Guarded on-site parking available" },
  { label: "Families & children", value: "Kids' play area available" },
  {
    label: "Groups & celebrations",
    value: "Group bookings and celebrations welcome — hosts up to 200 guests",
  },
  { label: "Dietary options", value: "Vegetarian options available" },
  {
    label: "Payments",
    value: "Cash, Ecocash, bank transfer, and card payments (Visa) accepted",
  },
  { label: "Takeout & delivery", value: "Both available" },
  { label: "Accessibility", value: "Wheelchair accessible" },
  { label: "Drinks", value: "Fully licensed restaurant & bar" },
  { label: "Group reservations", value: "Advance booking recommended for larger groups" },
];

/** Real Google reviews for Cultures Resort — used as testimonials on the site. */
export const testimonials = [
  {
    name: "Thobile M.",
    meta: "Local Guide · Google review",
    rating: 5,
    quote:
      "This place offers a variety of African dishes. We went for the goat leg, village chicken and fish and it was delicious. The staff is friendly and it's in a good location. Would definitely visit again.",
  },
  {
    name: "Tatenda M.",
    meta: "Google review",
    rating: 5,
    quote:
      "The environment is so peaceful and their African cuisine menu is so wide and the portions are more than generous. I would revisit over and over again.",
  },
  {
    name: "acg M.",
    meta: "Local Guide · Google review",
    rating: 5,
    quote:
      "Their goat dishes are incredible! I can still taste it a day later and wanting to go back. It has a good vibe that delivers a rich African feel. Friendly staff, fair portions and picturesque. Hidden gem.",
  },
] as const;

export const galleryCaptions = [
  "Garden dining at dusk — placeholder image",
  "Traditional plates, served family style — placeholder image",
  "Handcrafted détail and décor — placeholder image",
  "Cultural performance in the courtyard — placeholder image",
];

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Step Inside", to: "/gallery" },
  { label: "Menu", to: "/menu" },
  { label: "Our Story", to: "/our-story" },
  { label: "Experience", to: "/experience" },
  { label: "Events & Catering", to: "/events" },
  { label: "Contact", to: "/contact" },
] as const;

/** WebAura — the studio that designed and built this website. Change this one
 * value when WebAura moves to its permanent domain. */
export const WEBAURA_URL = "https://webaura.ngaatendwew.workers.dev/";

/** Google Maps for the Cultures Resort listing. No API key needed. */
export const MAPS_PLACE_ID = "ChIJMTkSNeOlMRkRoK7kK4kZYbE";
/** The owner's Google Business Profile link (shared by the owner). */
export const MAPS_PROFILE_URL = "https://maps.app.goo.gl/gcG6UrLFCwa21mQj9";
export const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=CULTURES%20RESORT%20TRADITIONAL%20AFRICAN%20RESTAURANT%2C%20Cnr%20Chiremba%20and%20Southey%20Rd%2C%20Harare&z=15&hl=en&output=embed";
export const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=Cultures+Resort%2C+Hillside%2C+Harare&destination_place_id=${MAPS_PLACE_ID}`;
