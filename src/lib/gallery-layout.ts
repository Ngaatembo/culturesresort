/**
 * Each gallery collection gets its own composition instead of one repeated
 * grid. Every photo stays a button that opens the shared lightbox.
 */
export type GalleryLayout = "panorama" | "filmstrip" | "anchor" | "mosaic";

export const layoutForCategory: Record<string, GalleryLayout> = {
  Garden: "panorama",
  Food: "filmstrip",
  Fire: "mosaic",
  Culture: "anchor",
  Night: "filmstrip",
  People: "anchor",
  Details: "mosaic",
};
