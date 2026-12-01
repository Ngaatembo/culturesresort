import { Link } from "@tanstack/react-router";
import { LazyImg } from "@/components/lazy-img";
import { Reveal } from "@/components/reveal";
import { MAPS_DIRECTIONS_URL } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import staffWelcome from "@/assets/staff-welcome.jpg";
import gardenGuests from "@/assets/optimized/garden-guests-daytime-900w.webp";
import grillChicken from "@/assets/grill-staff-lifting-chicken-800w.webp";
import playArea from "@/assets/optimized/play-area-800w.webp";
import nightWalkway from "@/assets/night-walkway-bridge.webp";

/**
 * "A day at Cultures": the gallery's closing story. Written as the visitor's
 * own afternoon (future pacing, sensory detail, one clear ending) using only
 * facts already stated elsewhere on the site.
 */
const chapters = [
  {
    n: "I",
    time: "Arrive",
    title: "Welcomed in",
    body: "You come in under the thatch and are handed a cup of maheu — the traditional fermented grain drink every guest is welcomed with.",
    img: {
      src: staffWelcome,
      alt: "A Cultures Resort team member welcoming guests beside African art at the entrance",
      w: 562,
      h: 1000,
    },
    aspect: "aspect-[4/5]",
  },
  {
    n: "II",
    time: "Settle in",
    title: "Find your table in the garden",
    body: "Tables spread across the lawn, under umbrellas and shade trees, among carved animals and woven craft.",
    img: {
      src: gardenGuests,
      alt: "Guests at tables under umbrellas on the sunlit lawn at Cultures Resort",
      w: 900,
      h: 675,
    },
    aspect: "aspect-[4/3]",
  },
  {
    n: "III",
    time: "Eat",
    title: "The fire does the rest",
    body: "Meat from the open coals, slow-cooked relishes, sadza and greens — served family style, to share.",
    img: {
      src: grillChicken,
      alt: "Cultures Resort grill staff lifting chicken from the open fire",
      w: 800,
      h: 1067,
    },
    aspect: "aspect-[4/5]",
  },
  {
    n: "IV",
    time: "Stay awhile",
    title: "Lunch that turns into the afternoon",
    body: "Families come for lunch and stay — the children have the play area, and nobody is in a hurry.",
    img: {
      src: playArea,
      alt: "The children's play area in the garden at Cultures Resort",
      w: 800,
      h: 1266,
    },
    aspect: "aspect-[4/5]",
  },
  {
    n: "V",
    time: "Into the evening",
    title: "The garden lights up",
    body: "As the light goes, the walkway glows under the thatch and the banana leaves.",
    img: {
      src: nightWalkway,
      alt: "The wooden walkway at night, lit under thatch and banana leaves",
      w: 720,
      h: 538,
    },
    aspect: "aspect-[4/3]",
  },
];

export function VisitStory() {
  return (
    <section
      className="relative overflow-hidden bg-ink py-20 text-bone lg:py-32"
      aria-labelledby="visit-story-title"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow rule-ochre mx-auto text-ochre">A day at Cultures</p>
          <h2
            id="visit-story-title"
            className="mt-6 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02]"
          >
            Picture your afternoon
            <em className="block text-ochre">from the first sip to the last light.</em>
          </h2>
        </Reveal>

        <ol className="relative mt-16 lg:mt-24">
          {/* the thread that runs through the day */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-4 w-px bg-gradient-to-b from-ochre/0 via-ochre/50 to-ochre/0 lg:left-1/2"
          />
          {chapters.map((c, i) => {
            const right = i % 2 === 1;
            return (
              <li
                key={c.n}
                className="relative grid gap-6 pb-16 pl-12 last:pb-0 lg:grid-cols-2 lg:gap-16 lg:pb-24 lg:pl-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-4 top-1 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border border-ochre/60 bg-ink font-display text-sm text-ochre lg:left-1/2"
                >
                  {c.n}
                </span>
                <Reveal className={cn(right ? "lg:col-start-2" : "lg:col-start-1 lg:pr-6")}>
                  <div className="overflow-hidden rounded-[var(--radius-media)]">
                    <LazyImg
                      src={c.img.src}
                      alt={c.img.alt}
                      width={c.img.w}
                      height={c.img.h}
                      className={cn("w-full object-cover", c.aspect)}
                    />
                  </div>
                </Reveal>
                <Reveal
                  delay={120}
                  className={cn(
                    "lg:self-center",
                    right ? "lg:col-start-1 lg:row-start-1 lg:pr-10 lg:text-right" : "lg:pl-6",
                  )}
                >
                  <p className="eyebrow text-ochre">{c.time}</p>
                  <h3 className="mt-3 font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-tight">
                    {c.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-4 max-w-md leading-relaxed text-bone/75",
                      right && "lg:ml-auto",
                    )}
                  >
                    {c.body}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <Reveal className="mx-auto mt-20 max-w-2xl text-center lg:mt-28">
          <p className="font-display text-[clamp(2rem,4vw,3.2rem)] italic leading-tight text-bone">
            Come hungry. Stay awhile.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/reservations"
              className="eyebrow bg-primary px-8 py-4 text-primary-foreground transition-colors hover:bg-ember"
            >
              Reserve your table
            </Link>
            <Link
              to="/events"
              hash="enquiry"
              className="eyebrow border border-bone/30 px-8 py-4 transition-colors hover:bg-bone/10"
            >
              Plan a celebration
            </Link>
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="eyebrow px-8 py-4 text-bone/80 underline decoration-ochre/60 underline-offset-8 hover:text-bone"
            >
              Get directions
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
