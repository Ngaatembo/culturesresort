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
