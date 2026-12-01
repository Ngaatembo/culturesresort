import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryEntry } from "@/lib/gallery";
import { cn } from "@/lib/utils";

type Open = (img: GalleryEntry) => void;

import type { GalleryLayout } from "@/lib/gallery-layout";

function Photo({
  img,
  onOpen,
  className,
  sizes,
  caption = true,
}: {
  img: GalleryEntry;
  onOpen: Open;
  className?: string;
  sizes: string;
  caption?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(img)}
      aria-label={`Open image: ${img.caption}`}
      className={cn(
        "group relative block w-full overflow-hidden rounded-[var(--radius-media)] bg-ink/10 text-left",
        className,
      )}
    >
      <img
        src={img.src}
        srcSet={img.srcSet}
        sizes={img.srcSet ? sizes : undefined}
        alt={img.alt}
        loading="lazy"
        decoding="async"
        style={img.position ? { objectPosition: img.position } : undefined}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] [transition-timing-function:var(--ease-premium)] group-hover:scale-[1.04] motion-reduce:transition-none"
      />
      {caption ? (
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent px-4 pb-3 pt-10 text-sm leading-snug text-bone opacity-90 transition-opacity group-hover:opacity-100">
          {img.caption}
        </span>
      ) : null}
    </button>
  );
}

/** Horizontal, swipeable sequence with visible prev/next controls. Never auto-plays. */
function Filmstrip({
  photos,
  onOpen,
  dark,
}: {
  photos: GalleryEntry[];
  onOpen: Open;
  dark?: boolean;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const step = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };
  const btn = cn(
    "grid h-11 w-11 place-items-center rounded-full border transition-colors",
    dark ? "border-bone/30 text-bone hover:bg-bone/10" : "border-border hover:bg-secondary",
  );
  return (
    <div>
      <ul
        ref={ref}
        className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-5 pb-2 [scrollbar-width:none] lg:-mx-10 lg:gap-4 lg:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((img, i) => (
          <li
            key={`${img.caption}-${i}`}
            className={cn(
              "shrink-0 snap-start",
              i % 3 === 0 ? "w-[78%] sm:w-[46%] lg:w-[34%]" : "w-[64%] sm:w-[36%] lg:w-[26%]",
            )}
          >
            <Photo
              img={img}
              onOpen={onOpen}
              sizes="(min-width: 1024px) 34vw, 78vw"
              className={i % 3 === 0 ? "aspect-[4/5]" : "aspect-[3/4]"}
            />
          </li>
        ))}
      </ul>
      {photos.length > 2 ? (
        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            className={btn}
            aria-label="Previous photos"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => step(1)} className={btn} aria-label="Next photos">
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className={cn("eyebrow ml-2", dark ? "text-bone/50" : "text-muted-foreground")}>
            {photos.length} photos · swipe or use the arrows
          </span>
        </div>
      ) : null}
    </div>
  );
}

export function CategoryGallery({
  layout,
  photos,
  onOpen,
  dark,
}: {
  layout: GalleryLayout;
  photos: GalleryEntry[];
  onOpen: Open;
  dark?: boolean;
}) {
  if (!photos.length) return null;
  const [first, ...rest] = photos as [GalleryEntry, ...GalleryEntry[]];

  // Too few photos for a sequence: show them large instead of a lone small card.
  if (layout === "filmstrip" && photos.length <= 2) layout = "panorama";
  if (layout === "filmstrip") return <Filmstrip photos={photos} onOpen={onOpen} dark={!!dark} />;

  if (layout === "panorama") {
    // One wide, immersive establishing shot, then the rest as a sequence.
    return (
      <div className="space-y-6">
        <Photo
          img={first}
          onOpen={onOpen}
          sizes="100vw"
          className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]"
        />
        {rest.length ? <Filmstrip photos={rest} onOpen={onOpen} dark={!!dark} /> : null}
      </div>
    );
  }

  if (layout === "anchor") {
    // A dominant photograph with smaller supporting moments alongside.
    const side = rest.slice(0, 4);
    const more = rest.slice(4);
    return (
      <div className="space-y-4">
        <div className="grid gap-3 lg:grid-cols-12 lg:gap-4">
          <Photo
            img={first}
            onOpen={onOpen}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="aspect-[4/5] sm:aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[34rem]"
          />
          {side.length ? (
            <div className="grid grid-cols-2 gap-3 lg:col-span-5 lg:auto-rows-fr lg:gap-4">
              {side.map((img, i) => (
                <Photo
                  key={`${img.caption}-${i}`}
                  img={img}
                  onOpen={onOpen}
                  caption={false}
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className={cn(
                    "aspect-square",
                    side.length <= 2 && "col-span-2 aspect-[16/10] lg:aspect-auto lg:h-full",
                    side.length === 3 && i === 0 && "col-span-2 aspect-[2/1]",
                  )}
                />
              ))}
            </div>
          ) : null}
        </div>
        {more.length ? <Filmstrip photos={more} onOpen={onOpen} dark={!!dark} /> : null}
      </div>
    );
  }

  // Magazine mosaic: varied spans on a dense grid, no card chrome.
  return (
    <ul className="grid grid-flow-dense grid-cols-2 gap-3 lg:auto-rows-[210px] lg:grid-cols-4 lg:gap-4">
      {photos.map((img, i) => {
        const p = i % 6;
        const span =
          p === 0
            ? "col-span-2 row-span-2 aspect-square lg:aspect-auto"
            : p === 3
              ? "col-span-2 aspect-[2/1] lg:aspect-auto"
              : "aspect-square lg:aspect-auto";
        return (
          <li key={`${img.caption}-${i}`} className={cn("min-w-0", span)}>
            <Photo
              img={img}
              onOpen={onOpen}
              caption={p === 0}
              sizes="(min-width: 1024px) 34vw, 50vw"
              className="h-full"
            />
          </li>
        );
      })}
    </ul>
  );
}
