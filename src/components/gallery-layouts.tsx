import { useRef, useState } from "react";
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
  const [failed, setFailed] = useState(false);
  // A photo that cannot load is hidden rather than left as an empty tile.
  if (failed) return null;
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
        onError={() => setFailed(true)}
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

/**
 * Food as a magazine: one spread at a time (a full-page photo beside two
 * smaller ones), turned with visible controls, swipe or arrow keys. The page
 * swings in from the spine; reduced-motion visitors get an instant change.
 */
function Magazine({ photos, onOpen }: { photos: GalleryEntry[]; onOpen: Open }) {
  const spreads: GalleryEntry[][] = [];
  for (let i = 0; i < photos.length; i += 3) spreads.push(photos.slice(i, i + 3));
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const touchX = useRef<number | null>(null);
  const turn = (d: 1 | -1) => {
    setDir(d);
    setPage((p) => (p + d + spreads.length) % spreads.length);
  };
  const spread = spreads[page] ?? [];
  const [lead, ...side] = spread;
  if (!lead) return null;
  const many = spreads.length > 1;
  return (
    <div
      className="[perspective:2200px]"
      onKeyDown={(e) => {
        if (!many) return;
        if (e.key === "ArrowRight") turn(1);
        if (e.key === "ArrowLeft") turn(-1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        const start = touchX.current;
        const end = e.changedTouches[0]?.clientX;
        touchX.current = null;
        if (!many || start == null || end == null || Math.abs(end - start) < 50) return;
        turn(end < start ? 1 : -1);
      }}
    >
      <div
        key={page}
        className={cn(
          "magazine-spread relative grid gap-3 rounded-[var(--radius-frame)] border border-border bg-card p-3 shadow-[0_30px_60px_-30px_rgba(43,33,26,0.45)] sm:p-4 lg:grid-cols-2 lg:gap-0 lg:p-5",
          dir > 0 ? "magazine-turn-next" : "magazine-turn-prev",
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-5 left-1/2 hidden w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-ink/15 to-transparent lg:block"
        />
        <div className="lg:pr-3">
          <Photo
            img={lead}
            onOpen={onOpen}
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="aspect-[4/5] lg:aspect-[4/5]"
          />
        </div>
        <div className="flex flex-col gap-3 lg:pl-3">
          <p className="eyebrow hidden items-center justify-between text-muted-foreground lg:flex">
            <span>From the Cultures table</span>
            <span>No. {String(page + 1).padStart(2, "0")}</span>
          </p>
          {side.length ? (
            side.map((img, i) => (
              <Photo
                key={`${img.caption}-${i}`}
                img={img}
                onOpen={onOpen}
                sizes="(min-width: 1024px) 46vw, 100vw"
                className={cn(
                  "aspect-[16/11] lg:aspect-auto lg:flex-1",
                  side.length === 1 && "lg:flex-1",
                )}
              />
            ))
          ) : (
            <p className="m-auto max-w-xs text-center font-display text-2xl italic text-muted-foreground">
              Traditional plates, cooked without hurry.
            </p>
          )}
        </div>
      </div>
      {many ? (
        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => turn(-1)}
            className="eyebrow inline-flex items-center gap-2 border border-border px-5 py-3 transition-colors hover:bg-secondary"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Prev
          </button>
          <span className="eyebrow text-muted-foreground" aria-live="polite">
            Page {page + 1} of {spreads.length}
          </span>
          <button
            type="button"
            onClick={() => turn(1)}
            className="eyebrow inline-flex items-center gap-2 border border-border px-5 py-3 transition-colors hover:bg-secondary"
            aria-label="Next page"
          >
            Next <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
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
  if (layout === "magazine") return <Magazine photos={photos} onOpen={onOpen} />;
  const [first, ...rest] = photos as [GalleryEntry, ...GalleryEntry[]];

  // Too few photos for a sequence: show them large instead of a lone small card.
  if (layout === "filmstrip" && photos.length <= 2)
    layout = photos.length === 2 ? "anchor" : "panorama";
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
  // Rows must end evenly: trailing single photos are widened so no photo is
  // left alone with an empty space beside it (2 columns on phones, 4 on desktop).
  const singles = photos.map((_, i) => i).filter((i) => i % 6 !== 0 && i % 6 !== 3);
  const cells = (cols: 2 | 4) =>
    photos.reduce((n, _, i) => n + (i % 6 === 0 ? 4 : i % 6 === 3 ? 2 : 1), 0) % cols;
  const mobileWiden = new Set(cells(2) ? singles.slice(-1) : []);
  const desktopWiden = new Set(singles.slice(-((4 - cells(4)) % 4) || singles.length));
  return (
    <ul className="grid grid-flow-dense grid-cols-2 gap-3 lg:auto-rows-[210px] lg:grid-cols-4 lg:gap-4">
      {photos.map((img, i) => {
        const p = i % 6;
        const single = p !== 0 && p !== 3;
        const widenMobile = single && mobileWiden.has(i);
        const widenDesktop = single && desktopWiden.has(i);
        const span =
          p === 0
            ? "col-span-2 row-span-2 aspect-square lg:aspect-auto"
            : p === 3
              ? "col-span-2 aspect-[2/1] lg:aspect-auto"
              : cn(
                  widenMobile ? "col-span-2 aspect-[2/1]" : "aspect-square",
                  widenDesktop ? "lg:col-span-2" : widenMobile && "lg:col-span-1",
                  "lg:aspect-auto",
                );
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
