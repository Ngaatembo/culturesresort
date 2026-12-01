import { LazyImg } from "@/components/lazy-img";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import lionKuduDay from "@/assets/optimized/seating-lion-kudu-810w.webp";
import leopardNight from "@/assets/optimized/night-leopard-statue-800w.webp";
import welcomePot from "@/assets/optimized/staff-pot-on-head-900w.webp";
import craftShop from "@/assets/optimized/craft-shop-picnic-tables-800w.webp";
import elephantBridge from "@/assets/optimized/elephant-bridge-562w.webp";
import gardenLion from "@/assets/optimized/garden-lion-562w.webp";

type Photo = { src: string; alt: string; width: number; height: number };

/**
 * Two genuine photographs layered like prints on a table: a large main image
 * with a smaller one overlapping its corner. Used for the "day into night"
 * pairings on the homepage and Gallery.
 */
export function LayeredPhotos({
  main,
  inset,
  flip = false,
  dark = false,
  mainAspect = "aspect-[4/5] sm:aspect-[5/4]",
  insetAspect = "aspect-[4/3]",
}: {
  main: Photo;
  inset: Photo;
  flip?: boolean;
  dark?: boolean;
  mainAspect?: string;
  insetAspect?: string;
}) {
  return (
    <div className="relative pb-10 sm:pb-12">
      <div className="overflow-hidden rounded-[var(--radius-frame)]">
        <LazyImg
          src={main.src}
          alt={main.alt}
          width={main.width}
          height={main.height}
          className={cn("w-full object-cover", mainAspect)}
        />
      </div>
      <div
        className={cn(
          "absolute bottom-0 w-[54%] overflow-hidden rounded-[var(--radius-media)] border-[6px] shadow-2xl sm:w-[42%]",
          dark ? "border-ink" : "border-background",
          flip ? "left-3 lg:-left-8" : "right-3 lg:-right-8",
        )}
      >
        <LazyImg
          src={inset.src}
          alt={inset.alt}
          width={inset.width}
          height={inset.height}
          className={cn("w-full object-cover", insetAspect)}
        />
      </div>
    </div>
  );
}

const stories: {
  eyebrow: string;
  title: string;
  em: string;
  body: string;
  main: Photo;
  inset: Photo;
  dark?: boolean;
  mainAspect?: string;
  insetAspect?: string;
}[] = [
  {
    eyebrow: "From day into night",
    title: "The same garden,",
    em: "two different moods.",
    body: "Sunlight over the tables, the lion and the kudu by day; lamplight, umbrellas and the leopard watching over the tables after dark.",
    main: {
      src: lionKuduDay,
      alt: "A picnic table under an umbrella beside the lion and kudu sculptures, with the thatched pavilion behind",
      width: 810,
      height: 1080,
    },
    inset: {
      src: leopardNight,
      alt: "A painted leopard sculpture beside the garden tables at night, under umbrellas and lights",
      width: 800,
      height: 599,
    },
    dark: true,
    mainAspect: "aspect-[4/5]",
  },
  {
    eyebrow: "Welcome & craft",
    title: "Carried by hand,",
    em: "made by hand.",
    body: "A welcome at the thatched entrance, and the craft shop beside the picnic tables — the people and the work that give Cultures its character.",
    main: {
      src: welcomePot,
      alt: "A Cultures Resort team member at the thatched entrance, balancing a clay pot on their head",
      width: 900,
      height: 1200,
    },
    inset: {
      src: craftShop,
      alt: "The thatched craft shop beside wooden picnic tables in the garden",
      width: 800,
      height: 600,
    },
    mainAspect: "aspect-[4/5]",
  },
  {
    eyebrow: "Paths through the garden",
    title: "Something to find",
    em: "around every corner.",
    body: "A wooden bridge past the elephant, and a lion keeping watch over the lawn — the grounds reward a slow wander.",
    main: {
      src: elephantBridge,
      alt: "A wooden walkway with a rustic railing passing a life-size elephant sculpture in the garden",
      width: 562,
      height: 1000,
    },
    inset: {
      src: gardenLion,
      alt: "A lion sculpture beyond bird statues and picnic tables on the garden lawn",
      width: 562,
      height: 1000,
    },
    mainAspect: "aspect-[4/5]",
    insetAspect: "aspect-[3/4]",
  },
];

/** Editorial opening for the Gallery: three layered photo stories, then the full archive. */
export function GalleryStories() {
  return (
    <div>
      {stories.map((s, i) => {
        const flip = i % 2 === 1;
        return (
          <section
            key={s.eyebrow}
            className={cn(
              "py-16 lg:py-24",
              s.dark ? "bg-ink text-bone" : i % 2 ? "grain bg-secondary/40" : "bg-background",
            )}
          >
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-10">
              <Reveal className={cn("lg:col-span-7", flip && "lg:col-start-6 lg:row-start-1")}>
                <LayeredPhotos
                  main={s.main}
                  inset={s.inset}
                  flip={flip}
                  dark={!!s.dark}
                  {...(s.mainAspect ? { mainAspect: s.mainAspect } : {})}
                  {...(s.insetAspect ? { insetAspect: s.insetAspect } : {})}
                />
              </Reveal>
              <Reveal
                delay={120}
                className={cn("lg:col-span-5", flip && "lg:col-start-1 lg:row-start-1")}
              >
                <p className={cn("eyebrow rule-ochre", s.dark ? "text-ochre" : "text-primary")}>
                  {s.eyebrow}
                </p>
                <h2 className="mt-6 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.03]">
                  {s.title}
                  <em className={cn("block", s.dark ? "text-ochre" : "text-primary")}>{s.em}</em>
                </h2>
                <p
                  className={cn(
                    "mt-6 max-w-md leading-relaxed",
                    s.dark ? "text-bone/75" : "text-muted-foreground",
                  )}
                >
                  {s.body}
                </p>
                {i === stories.length - 1 ? (
                  <a
                    href="#all-photos"
                    className="eyebrow mt-9 inline-block bg-primary px-7 py-4 text-primary-foreground transition-colors hover:bg-ember"
                  >
                    Browse every photo ↓
                  </a>
                ) : null}
              </Reveal>
            </div>
          </section>
        );
      })}
    </div>
  );
}
