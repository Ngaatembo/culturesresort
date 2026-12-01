/**
 * Each gallery collection gets its own composition instead of one repeated
 * grid. Every photo stays a button that opens the shared lightbox.
 */
export type GalleryLayout = "panorama" | "filmstrip" | "anchor" | "mosaic" | "magazine";

export const layoutForCategory: Record<string, GalleryLayout> = {
  Garden: "panorama",
  Food: "magazine",
  Fire: "mosaic",
  Culture: "anchor",
  Night: "filmstrip",
  People: "anchor",
  Details: "mosaic",
};

/**
 * The next step offered beside each collection, at the moment a photo has
 * made someone want to come: food leads to the menu, the garden to a table,
 * people and culture to a celebration. Wording uses only facts on the site.
 */
export type CollectionCta = {
  line: string;
  label: string;
  to: "/menu" | "/reservations" | "/events";
  hash?: string;
  secondary?: { label: string; to: "/menu" | "/reservations" | "/events"; hash?: string };
};

export const ctaForCategory: Record<string, CollectionCta> = {
  Garden: {
    line: "Your table is somewhere in this garden.",
    label: "Reserve a table",
    to: "/reservations",
  },
  Food: {
    line: "Hungry yet? Every plate here is on the menu.",
    label: "Order from the menu",
    to: "/menu",
    secondary: { label: "Reserve a table", to: "/reservations" },
  },
  Fire: {
    line: "Cooked over open coals, served family style.",
    label: "See what's on the fire",
    to: "/menu",
  },
  Culture: {
    line: "Weddings, roora and celebrations — hosted here or catered at your venue.",
    label: "Plan a celebration",
    to: "/events",
    hash: "enquiry",
  },
  Night: {
    line: "Stay on as the garden lights up.",
    label: "Reserve a table",
    to: "/reservations",
  },
  People: {
    line: "The team that welcomes you can also cater your gathering.",
    label: "Enquire about catering",
    to: "/events",
    hash: "catering",
    secondary: { label: "Plan an event", to: "/events", hash: "enquiry" },
  },
};
