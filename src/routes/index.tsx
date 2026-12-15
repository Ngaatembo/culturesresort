import { LazyImg } from "@/components/lazy-img";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Flame, Palette, Play, Plus, Star, Trees, Users, Volume2, VolumeX } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ParallaxImage } from "@/components/parallax-image";
import { DishMedia } from "@/components/dish-media";
import { TrustReviews } from "@/components/trust-reviews";
import { testimonials } from "@/lib/site-data";
import { useSiteSettings } from "@/lib/site-settings-query";
import { images } from "@/lib/gallery";
import { getMenu, type MenuItemOut } from "@/lib/data/menu";
import { dishPhotos } from "@/lib/dish-photos";
import { useOrder } from "@/lib/order";
import { LogoIntroOverlay } from "@/components/site/logo-intro-overlay";
import { VideoTourModal } from "@/components/video-tour-modal";
import { useSlotImage } from "@/lib/homepage-images";
import fireGrill from "@/assets/fire-nyama-choma.jpg";
import thatchedHall800 from "@/assets/optimized/interior-thatched-hall-800w.webp";
import cateringBuffet800 from "@/assets/optimized/catering-buffet-line-800w.webp";
import gardenGuests from "@/assets/optimized/garden-guests-daytime-900w.webp";
import potjiePots from "@/assets/potjie-pots-table.webp";
import grillStaffTurning from "@/assets/grill-staff-turning-meat-800w.webp";
import { LayeredPhotos } from "@/components/gallery-stories";
import { LocationMap } from "@/components/location-map";
import kuduDay from "@/assets/optimized/kudu-statue-garden-1200w.webp";
import leopardNight from "@/assets/optimized/night-leopard-statue-800w.webp";
import { MAPS_DIRECTIONS_URL } from "@/lib/site-data";
import grillStaffLiftingChicken800 from "@/assets/grill-staff-lifting-chicken-800w.webp";
import grillStaffLiftingChicken1600 from "@/assets/grill-staff-lifting-chicken-1600w.webp";
import fireCookingLoop from "@/assets/video/fire-cooking-loop.mp4";
import entranceTour from "@/assets/video/entrance-tour.mp4";
import gardenLoop from "@/assets/video/garden-loop.mp4";
import logoWatermark from "@/assets/logo-mark-transparent.png";
import { LazyVideo } from "@/components/lazy-video";
import { canPlayAmbientVideo } from "@/lib/media-prefs";
import { responsive, responsiveProps } from "@/lib/responsive-images";
import { cn } from "@/lib/utils";

type PreviewDish = MenuItemOut & { categoryTitle: string; categorySlug: string };

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://culturesresort.co.zw/" }],
    meta: [
      { title: "Cultures Resort | Traditional African Restaurant in Harare" },
      {
        name: "description",
        content:
          "Cultures Resort is a Traditional African Restaurant offering charcoal-grilled meats and stews, served with traditional African delicacies from across Africa. Corner of Chiremba and Southey Road, Hillside, Harare.",
      },
      {
        property: "og:title",
        content: "Cultures Resort | Traditional African Restaurant in Harare",
      },
      {
        property: "og:description",
        content:
          "Charcoal-grilled meats and stews, served with traditional African delicacies from across Africa. Open daily, 10am – 10pm.",
      },
    ],
  }),
  component: Home,
});

const pillars: {
  eyebrow: string;
  title: string;
  body: string;
  image: { src: string; srcSet?: string; sizes?: string; width: number; height: number };
  primary: { label: string; to: "/reservations" | "/events" | "/menu"; hash?: string };
  secondary: { label: string; to: "/reservations" | "/events" | "/menu"; hash?: string };
}[] = [
  {
    eyebrow: "Dining",
    title: "A table in the garden",
    body: "Traditional African dishes, fire-grilled meats and clay pot cooking, served under the trees.",
    image: {
      ...responsiveProps(images.feastPlatterMixed, responsive.feast),
      sizes: "(min-width: 768px) 33vw, 100vw",
      width: 1080,
      height: 810,
    },
    primary: { label: "Reserve a table", to: "/reservations" },
    secondary: { label: "See the menu", to: "/menu" },
  },
  {
    eyebrow: "Events & celebrations",
    title: "Gatherings worth remembering",
    body: "Birthdays, family gatherings, weddings, roora and business functions — hosted at Cultures Resort for groups up to 200 guests.",
    image: { src: thatchedHall800, width: 800, height: 1067 },
    primary: { label: "Plan an event", to: "/events", hash: "enquiry" },
    secondary: { label: "How it works", to: "/events", hash: "planning" },
  },
  {
    eyebrow: "Catering",
    title: "On-site and off-site catering",
    body: "Weddings, roora, birthdays and family functions — catered at Cultures Resort or wherever you're hosting.",
    image: { src: cateringBuffet800, width: 800, height: 1067 },
    primary: { label: "Enquire about catering", to: "/events", hash: "catering" },
    secondary: { label: "Send an enquiry", to: "/events", hash: "enquiry" },
  },
];

function Home() {
  const { business } = useSiteSettings();
  const [playVideo, setPlayVideo] = useState(false);
  const [heroEnded, setHeroEnded] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const heroImg = useSlotImage("hero", images.entranceBananaLeaves);
  const cultureImg = useSlotImage("drums", images.drums);
  const foodImg = useSlotImage("food", images.food);
  const foodMainImg = useSlotImage("food", images.sadzaGreensPlatter);
  const [signatureDishes, setSignatureDishes] = useState<PreviewDish[] | null>(null);
  const [craftMuted, setCraftMuted] = useState(true);
  const craftVideoRef = useRef<HTMLVideoElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const { add, has } = useOrder();

  useEffect(() => {
    // Reduced-motion, data-saver and 2G/3G visitors keep the static images:
    // starting playback on a link that can't sustain it causes repeated
    // stalls instead of a smooth loop (see canPlayAmbientVideo).
    // Keep the mobile hero on its optimized static image. The hero is the
    // first viewport's largest visual; downloading an ambient MP4 here adds
    // avoidable network work on phones and can compete with the page's
    // critical content. Desktop keeps the existing video treatment.
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (!canPlayAmbientVideo() || isMobile) return;

    setPlayVideo(true);
  }, []);

  // Belt-and-braces autoplay: React's `muted` JSX attribute doesn't always
  // sync to the underlying DOM property in time for the browser's autoplay
  // check, especially on a <video> that only mounts after the page has
  // already loaded (as this one does, swapping in once `playVideo` flips).
  // Setting `.muted` imperatively before calling `.play()` avoids that gap —
  // without it, a blocked autoplay just silently freezes on the poster
  // frame, which looks identical to "the video never loaded".
  //
  // We also watch for repeated buffering stalls: on a connection that's
  // borderline (rather than clearly slow up front), the video can still
  // start and then keep freezing mid-playback. If it stalls more than a
  // couple of times, we give up and drop back to the static poster image
  // rather than leaving a half-frozen video on screen.
  useEffect(() => {
    if (!playVideo) return;
    const el = heroVideoRef.current;
    if (!el) return;
    el.muted = true;
    el.play().catch(() => {
      // Autoplay can still be blocked by the browser (e.g. data-saver
      // mode) — the poster frame remains a reasonable fallback either way.
    });

    let stallCount = 0;
    const onStall = () => {
      stallCount += 1;
      if (stallCount > 2) setPlayVideo(false);
    };
    el.addEventListener("waiting", onStall);
    el.addEventListener("stalled", onStall);
    return () => {
      el.removeEventListener("waiting", onStall);
      el.removeEventListener("stalled", onStall);
    };
  }, [playVideo]);

  useEffect(() => {
    getMenu()
      .then((data) => {
        const flattened: PreviewDish[] = data.food.flatMap((c) =>
          c.items.map((item) => ({ ...item, categoryTitle: c.title, categorySlug: c.slug })),
        );
        // Dishes the team marked as featured come first; plain menu order fills any gap.
        const featured = flattened.filter((d) => d.featured);
        const rest = flattened.filter((d) => !d.featured);
        setSignatureDishes([...featured, ...rest].slice(0, 3));
      })
      .catch(() => setSignatureDishes([]));
  }, []);

  return (
    <>
      <LogoIntroOverlay />
      {/* Hero */}
      <section className="hero-frame relative flex min-h-[92svh] items-end overflow-hidden">
        <ParallaxImage strength={44} className="absolute inset-0 h-full w-full">
          {playVideo && !heroEnded ? (
            <video
              ref={heroVideoRef}
              src={gardenLoop}
              poster={
                heroImg === responsive.hero.original && responsive.hero.avifLargest
                  ? responsive.hero.avifLargest
                  : responsiveProps(heroImg, responsive.hero).src
              }
              autoPlay
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              onEnded={() => setHeroEnded(true)}
              className="h-[122%] w-full object-cover object-[60%_50%] md:object-[50%_68%]"
            />
          ) : (
            <picture className="contents">
              {/* AVIF (~40% smaller) only while the hero slot is still the bundled
                  photo; an admin-assigned hero image is served untouched. */}
              {heroImg === responsive.hero.original && responsive.hero.avifSrcSet ? (
                <source type="image/avif" srcSet={responsive.hero.avifSrcSet} sizes="100vw" />
              ) : null}
              <img
                {...responsiveProps(heroImg, responsive.hero)}
                sizes="100vw"
                alt="The thatched entrance to Cultures Resort, framed by banana plants"
                width={1920}
                height={2560}
                className="h-[122%] w-full object-cover object-[60%_50%] md:object-[50%_68%]"
                fetchPriority="high"
              />
            </picture>
          )}
        </ParallaxImage>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/35" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-32 text-bone lg:px-10 lg:pb-24">
          <Reveal>
            <p className="eyebrow text-ochre">African hospitality destination · Hillside, Harare</p>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.6rem,8vw,4.75rem)] leading-[0.95]">
              More than a place to dine.
              <span className="block italic text-ochre">A place to gather.</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-bone/80 sm:text-lg">
              Traditional African cooking served in an open garden, among carved wood, woven fibre
              and open flame — for a meal, a celebration, or catering wherever you're hosting.
            </p>
          </Reveal>
          <Reveal delay={270}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/reservations"
                className="group eyebrow bg-primary px-8 py-5 text-center text-primary-foreground transition-all duration-300 [transition-timing-function:var(--ease-premium)] hover:-translate-y-0.5 hover:opacity-90"
              >
                Reserve a table{" "}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                to="/events"
                hash="enquiry"
                className="eyebrow border border-bone/40 px-8 py-5 text-center transition-all duration-300 [transition-timing-function:var(--ease-premium)] hover:-translate-y-0.5 hover:bg-bone/10"
              >
                Plan an event or catering
              </Link>
              <Link
                to="/menu"
                className="eyebrow flex items-center justify-center px-8 py-5 text-center text-bone/75 underline decoration-ochre/60 underline-offset-8 transition-colors hover:text-bone"
              >
                Explore the menu
              </Link>
              <button
                type="button"
                onClick={() => setTourOpen(true)}
                className="group eyebrow flex items-center justify-center gap-2 px-8 py-5 text-bone/75 transition-colors hover:text-bone"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                Take a 1-min tour
              </button>
            </div>
          </Reveal>
          <Reveal delay={340}>
            <ul className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-bone/15 pt-6 text-xs">
              {["Traditional clay pot dining", "Open air garden", "Live music"].map((stat, i) => (
                <li key={stat} className="flex items-center gap-3">
                  {i > 0 ? (
                    <span className="text-ochre/60" aria-hidden="true">
                      •
                    </span>
                  ) : null}
                  <span className="eyebrow text-bone/70">{stat}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <a
          href="#gather"
          className="eyebrow absolute inset-x-0 bottom-6 z-10 hidden flex-col items-center gap-2 text-bone/70 transition-colors hover:text-bone sm:flex"
          aria-label="Scroll to explore"
        >
          Scroll to explore
          <span className="h-8 w-px animate-pulse bg-bone/50" aria-hidden="true" />
        </a>
      </section>

      {/* Step inside — the gallery, right after the hero so nobody misses it */}
      <section className="relative overflow-hidden bg-ink py-16 text-bone lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <Reveal className="lg:col-span-7">
            <LayeredPhotos
              main={{
                src: kuduDay,
                alt: "A carved kudu statue on the lawn at Cultures Resort, with thatched buildings and umbrellas behind on a sunny day",
                width: 1200,
                height: 900,
              }}
              inset={{
                src: leopardNight,
                alt: "A painted leopard sculpture beside the garden tables at night, under umbrellas and lights",
                width: 800,
                height: 599,
              }}
              dark
              mainAspect="aspect-[4/3] sm:aspect-[16/10]"
            />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <p className="eyebrow rule-ochre text-ochre">Step inside</p>
            <h2 className="mt-6 font-display text-[clamp(2.3rem,4.6vw,3.8rem)] leading-[1.02]">
              See it before
              <em className="block text-ochre">you arrive.</em>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-bone/75">
              The garden by day and by lamplight, the fire, the plates and the people — a look
              around Cultures, as it really is.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <Link
                to="/gallery"
                className="eyebrow bg-ochre px-8 py-4 text-center text-ink transition-colors hover:bg-bone"
              >
                Step inside →
              </Link>
              <Link
                to="/gallery"
                hash="all-photos"
                className="eyebrow text-center text-bone/80 underline decoration-ochre/60 underline-offset-8 hover:text-bone"
              >
                Browse every photo
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Three ways to gather — the three commercial pillars, each with a clear next step */}
      <section id="gather" className="bg-background pb-4 pt-16 lg:pt-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="eyebrow rule-ochre text-primary">Three ways to gather</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] leading-tight">
              Dine with us, celebrate with us, or let us bring the table to you.
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-14 lg:gap-8">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 90}>
                <article
                  className={cn(
                    "group flex h-full flex-col overflow-hidden rounded-2xl border border-border border-t-4 bg-card shadow-sm",
                    ["border-t-primary", "border-t-ochre", "border-t-leaf"][i],
                  )}
                >
                  <Link
                    to={p.primary.to}
                    {...(p.primary.hash ? { hash: p.primary.hash } : {})}
                    className="relative block overflow-hidden"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <LazyImg
                      {...p.image}
                      alt=""
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 [transition-timing-function:var(--ease-premium)] group-hover:scale-[1.04]"
                    />
                    <span className="eyebrow absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1.5 text-bone backdrop-blur">
                      {p.eyebrow}
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-6 lg:p-7">
                    <h3 className="font-display text-2xl leading-snug">{p.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {p.body}
                    </p>
                    <div className="mt-6 flex flex-col gap-2">
                      <Link
                        to={p.primary.to}
                        {...(p.primary.hash ? { hash: p.primary.hash } : {})}
                        className="eyebrow w-full rounded-full bg-primary px-6 py-3.5 text-center text-primary-foreground transition-colors hover:bg-ember"
                      >
                        {p.primary.label}
                      </Link>
                      <Link
                        to={p.secondary.to}
                        {...(p.secondary.hash ? { hash: p.secondary.hash } : {})}
                        className="eyebrow py-2 text-center text-primary underline decoration-primary/40 underline-offset-8"
                      >
                        {p.secondary.label}
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Food */}
      <section className="bg-clay text-bone">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-1 px-1 pt-1 lg:grid-cols-3 lg:gap-2 lg:px-2 lg:pt-2">
          <div className="col-span-2 aspect-[16/11] overflow-hidden lg:col-span-2 lg:aspect-auto">
            <LazyImg
              {...responsiveProps(foodMainImg, responsive.sadzaGreens)}
              sizes="(min-width: 1024px) 66vw, 100vw"
              alt="Meal served at Cultures Resort: sadza, cooked greens, brown rice and chips on a steel platter, with a small bowl of gravy"
              width={1920}
              height={2560}
              className="h-full w-full object-cover object-center"
            />
          </div>
          <div className="hidden h-full grid-rows-2 gap-2 lg:grid">
            <div className="overflow-hidden">
              <LazyImg
                src={images.sadzaPlate}
                alt="Sadza and covo served on a white plate at an outdoor wooden table"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden">
              <LazyImg
                {...responsiveProps(images.porkSizzler, responsive.pork)}
                sizes="25vw"
                alt="Sizzling grilled pork served on a hot plate with tomato and onion"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-3xl px-5 py-16 text-center lg:px-10 lg:py-24">
          <Reveal>
            <p className="eyebrow text-ochre">The Cultures table</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.25rem)] leading-tight">
              Traditional plates, cooked without hurry
            </h2>
            <p className="mx-auto mt-6 max-w-md leading-relaxed text-bone/75">
              Slow-cooked relishes, grains, greens and meat from the open fire — served family style
              on wood and clay.
            </p>
            <ul className="mx-auto mt-10 grid max-w-3xl gap-4 text-left sm:grid-cols-3">
              {(signatureDishes ?? [null, null, null]).map((dish, i) =>
                dish ? (
                  <li key={dish.id} className="card-tactile overflow-hidden rounded-2xl bg-bone/5">
                    <div className="aspect-[4/3] overflow-hidden">
                      <DishMedia
                        imageSrc={
                          dish.imageUrl
                            ? `/gallery-image/${dish.imageUrl}`
                            : (dishPhotos[dish.name] ?? foodImg)
                        }
                        videoSrc={dish.videoUrl ? `/gallery-image/${dish.videoUrl}` : null}
                        alt={dish.name}
                        className="h-full"
                      />
                    </div>
                    <div className="p-4">
                      <p className="eyebrow text-ochre">{dish.categoryTitle}</p>
                      <div className="mt-1 flex items-start justify-between gap-2">
                        <h3 className="min-w-0 font-display text-lg leading-tight">{dish.name}</h3>
                        <span className="shrink-0 text-sm text-bone/70">{dish.price}</span>
                      </div>
                      {dish.options.length > 1 ? (
                        // Dishes with portions: the guest picks one on the menu.
                        <Link
                          to="/menu"
                          className="eyebrow mt-3 flex w-full items-center justify-center gap-2 border border-bone/25 px-3 py-2.5 text-bone/85 transition-colors hover:bg-bone/10"
                        >
                          Choose a portion on the menu →
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            add({
                              id: String(dish.id),
                              name: dish.name,
                              category: dish.categoryTitle,
                              price: dish.price,
                            })
                          }
                          className="eyebrow mt-3 flex w-full items-center justify-center gap-2 border border-bone/25 px-3 py-2.5 text-bone/85 transition-colors hover:bg-bone/10"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          {has(String(dish.id)) ? "Added — add another" : "Add to order"}
                        </button>
                      )}
                    </div>
                  </li>
                ) : (
                  <li
                    key={i}
                    className="aspect-[4/3] animate-pulse rounded-2xl bg-bone/10 sm:aspect-auto"
                  />
                ),
              )}
            </ul>
            <Link
              to="/menu"
              className="eyebrow mt-10 inline-block bg-primary px-7 py-4 text-primary-foreground"
            >
              Explore the menu →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Fire */}
      <section className="relative flex h-[60svh] items-center justify-center overflow-hidden">
        <ParallaxImage strength={30} className="absolute inset-0 h-full w-full">
          {playVideo ? (
            <LazyVideo
              src={fireCookingLoop}
              poster={responsive.fire.smallest}
              muted
              loop
              aria-hidden="true"
              className="h-[122%] w-full object-cover"
            />
          ) : (
            <LazyImg
              {...responsiveProps(fireGrill, responsive.fire)}
              sizes="100vw"
              alt="Ribs and cuts of meat charring over open charcoal"
              width={1600}
              height={900}
              className="h-[122%] w-full object-cover"
            />
          )}
        </ParallaxImage>
        <div className="absolute inset-0 flex items-center justify-center bg-ink/55 text-center">
          <Reveal className="px-5">
            <span className="mx-auto block h-px w-12 bg-ochre" aria-hidden="true" />
            <blockquote className="mt-6 max-w-2xl font-display text-[clamp(1.8rem,4.5vw,3.25rem)] italic leading-tight text-bone">
              Where tradition meets fire.
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* Events & celebrations — the genuine grounds, shown large */}
      <section
        id="celebrations"
        className="relative overflow-hidden bg-ink py-20 text-bone lg:py-32"
      >
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-10">
          <Reveal className="relative lg:col-span-7">
            <div className="overflow-hidden rounded-[var(--radius-frame)]">
              <LazyImg
                {...responsiveProps(images.pavilionWide, responsive.pavilion)}
                sizes="(min-width: 1024px) 58vw, 100vw"
                alt="The thatched pavilion at Cultures Resort, with a stone path through the garden to the seating under umbrellas"
                width={1024}
                height={1536}
                className="aspect-[4/5] w-full object-cover object-[50%_40%] sm:aspect-[5/4]"
              />
            </div>
            <div className="absolute -bottom-10 right-4 hidden w-[44%] overflow-hidden rounded-[var(--radius-media)] border-[6px] border-ink shadow-2xl sm:block lg:-right-10">
              <LazyImg
                src={gardenGuests}
                alt="Guests at tables under umbrellas on the Cultures Resort lawn on a sunny day"
                width={900}
                height={675}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5 lg:pl-4">
            <p className="eyebrow rule-ochre text-ochre">Events &amp; celebrations</p>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.02]">
              Celebrate under the thatch
              <em className="block text-ochre">and the open sky.</em>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-bone/75">
              Birthdays, family gatherings, weddings, roora and business functions — hosted at
              Cultures Resort for groups up to 200 guests.
            </p>
            <dl className="mt-9 grid grid-cols-2 gap-6 border-t border-bone/15 pt-6">
              <div>
                <dt className="eyebrow text-bone/55">Groups</dt>
                <dd className="mt-2 font-display text-3xl">Up to 200</dd>
              </div>
              <div>
                <dt className="eyebrow text-bone/55">Planning</dt>
                <dd className="mt-2 font-display text-xl leading-snug">
                  Confirmed with you directly
                </dd>
              </div>
            </dl>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <Link
                to="/events"
                hash="enquiry"
                className="eyebrow bg-ochre px-8 py-4 text-center text-ink transition-colors hover:bg-bone"
              >
                Plan an event
              </Link>
              <Link
                to="/events"
                hash="planning"
                className="eyebrow text-center text-bone/80 underline decoration-ochre/60 underline-offset-8 hover:text-bone"
              >
                How planning works
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Catering — on-site and off-site, side by side */}
      <section id="catering-home" className="grain relative bg-background py-20 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:items-end lg:gap-16 lg:px-10">
          <Reveal className="lg:col-span-6 lg:col-start-7 lg:row-start-1">
            <LayeredPhotos
              main={{
                src: grillStaffTurning,
                alt: "Cultures Resort grill staff turning meat over the open coals",
                width: 800,
                height: 1067,
              }}
              inset={{
                src: potjiePots,
                alt: "Three-legged potjie pots and served plates laid out on a wooden table",
                width: 720,
                height: 479,
              }}
              flip
              mainAspect="aspect-[4/5] lg:aspect-[5/6]"
            />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-6 lg:row-start-1">
            <p className="eyebrow rule-ochre text-primary">Catering</p>
            <h2 className="mt-6 max-w-xl font-display text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.02]">
              We bring the food
              <em className="block text-primary">and the fire to you.</em>
            </h2>
            <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">
              Catering is a big part of what this family business does — weddings, roora and
              traditional ceremonies, birthdays, family functions, and gatherings of every kind.
            </p>
            <ol className="mt-10 divide-y divide-border border-y border-border">
              {[
                {
                  n: "01",
                  title: "On-site, at Cultures Resort",
                  body: "Bring your guests to the garden — Cultures Resort hosts groups up to 200 guests.",
                  hash: "catering",
                  cta: "Enquire about on-site",
                },
                {
                  n: "02",
                  title: "Off-site, at your venue",
                  body: "Hosting at home, a hall or a ceremony venue? The team can bring the food and the fire to you.",
                  hash: "catering-offsite",
                  cta: "Enquire about off-site",
                },
              ].map((o) => (
                <li
                  key={o.n}
                  className="grid gap-3 py-6 sm:grid-cols-[3.5rem_1fr] sm:items-start sm:gap-6"
                >
                  <span className="font-display text-2xl text-primary">{o.n}</span>
                  <div>
                    <h3 className="font-display text-2xl leading-snug">{o.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{o.body}</p>
                    <Link
                      to="/events"
                      hash={o.hash}
                      className="eyebrow mt-4 inline-block whitespace-nowrap border border-foreground/20 px-5 py-3 text-center transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      {o.cta} →
                    </Link>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Intro */}
      <section id="story" className="grain bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 lg:grid-cols-12 lg:px-10">
          <Reveal className="relative lg:col-span-5">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink">
              <LazyVideo
                ref={craftVideoRef}
                src={fireCookingLoop}
                poster={responsive.fire.smallest}
                muted={craftMuted}
                loop
                aria-label="Behind the craft: cooking over the open fire at Cultures Resort"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <p className="eyebrow absolute left-5 top-5 text-bone/85">Behind the craft</p>
              <button
                type="button"
                onClick={() => setCraftMuted((m) => !m)}
                aria-label={craftMuted ? "Turn sound on" : "Turn sound off"}
                className="absolute bottom-5 right-5 grid h-10 w-10 place-items-center rounded-full bg-ink/60 text-bone backdrop-blur transition-colors hover:bg-ink/80"
              >
                {craftMuted ? (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
            <div className="absolute -bottom-6 -right-6 hidden max-w-[13rem] rounded-2xl border border-border bg-card p-5 shadow-lift sm:block">
              <p className="font-display text-3xl italic text-primary">est.</p>
              <p className="mt-1 text-sm leading-snug text-muted-foreground">
                A garden built around craft, fire and shared tables.
              </p>
            </div>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="eyebrow rule-ochre text-primary">Our table</p>
              <p className="mt-6 font-display text-2xl italic leading-tight text-primary sm:text-3xl">
                Come hungry. Stay awhile.
              </p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] leading-tight">
                A place to eat, relax and spend time together
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-6 space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                <p>
                  Cultures Resort sits on the corner of Chiremba and Southey Road in Hillside,
                  Harare. It was built around a simple idea: that African food is best shared
                  slowly, outdoors, with people you like.
                </p>
                <p>
                  The kitchen cooks traditional dishes. The grounds hold African art, handcrafted
                  objects and shade trees. Families come for lunch and stay through the afternoon.
                </p>
                <Link
                  to="/our-story"
                  className="eyebrow inline-block border-b border-primary pb-2 text-primary"
                >
                  Read our story
                </Link>
              </div>
            </Reveal>
            <Reveal delay={200} className="mt-12 grid gap-6 sm:grid-cols-2">
              {[
                { title: "Traditional cooking", body: "Slow, open-fire dishes.", Icon: Flame },
                { title: "Open ground", body: "Tables spread across the garden.", Icon: Trees },
                {
                  title: "Craft on show",
                  body: "Carved wood, clay and woven fibre.",
                  Icon: Palette,
                },
                { title: "Room for everyone", body: "Long tables, kids welcome.", Icon: Users },
              ].map(({ title, body, Icon }) => (
                <div key={title} className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-secondary text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-base leading-tight">{title}</p>
                    <p className="mt-1 text-sm leading-snug text-muted-foreground">{body}</p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Chef / story */}
      <section className="relative overflow-hidden bg-ink text-bone">
        <LazyImg
          src={grillStaffLiftingChicken1600}
          srcSet={`${grillStaffLiftingChicken800} 800w, ${grillStaffLiftingChicken1600} 1600w`}
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width={1600}
          height={2133}
          style={{ objectPosition: "50% 60%" }}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="relative mx-auto max-w-4xl px-5 py-16 text-center lg:px-10 lg:py-24">
          <Reveal>
            <p className="eyebrow rule-ochre mx-auto text-ochre">The hand behind the fire</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-tight">
              A lifetime in the kitchen.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-bone/85">
              Cultures' kitchen is led by Chef Joseph, trained in the fire rather than the classroom
              — the same slow, unhurried approach passed down through years at the flame shapes
              every plate that leaves this kitchen today.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Maheu — client-confirmed as a daily welcome ritual for every arriving guest */}
      <section className="bg-clay py-14 text-bone">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <Reveal className="overflow-hidden rounded-2xl">
            <LazyImg
              {...responsiveProps(images.traditionalDrinkPouring, responsive.drink)}
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt="Two staff members in branded caps preparing maheu and traditional snacks beside large clay pots and calabashes"
              width={896}
              height={1120}
              className="aspect-[4/5] w-full object-cover"
            />
          </Reveal>
          <Reveal delay={90} className="text-center lg:text-left">
            <p className="eyebrow text-ochre">Start with a taste of home</p>
            <p className="mt-3 font-display text-2xl italic leading-snug lg:text-3xl">Maheu</p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-bone/80 lg:mx-0">
              Every guest is welcomed with a cup of maheu, a traditional fermented grain drink, the
              moment they arrive — a small gesture that sets the tone for the visit.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Reviews */}
      <section className="relative overflow-hidden bg-background pb-16 pt-10 lg:py-24">
        <LazyImg
          {...responsiveProps(logoWatermark, responsive.logoMarkTransparent)}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[85%] w-auto -translate-x-1/2 -translate-y-1/2 select-none opacity-[0.06] lg:h-[70%]"
        />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
          <Reveal>
            <p className="eyebrow rule-ochre text-primary">What people remember</p>
            <h2 className="mt-6 max-w-2xl font-display text-[clamp(2rem,4vw,3.25rem)] leading-tight">
              Straight from Google &amp; TripAdvisor
            </h2>
          </Reveal>
          <div
            className="mt-16 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible"
            style={{ scrollbarWidth: "none" }}
          >
            {testimonials.map((t, i) => (
              <Reveal
                key={t.name}
                delay={i * 100}
                className="card-tactile w-[85%] shrink-0 snap-start rounded-2xl border border-border bg-card p-7 shadow-card sm:w-[60%] lg:w-auto"
              >
                <div className="flex items-center gap-3">
                  <span className="eyebrow grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-base leading-tight">{t.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{t.meta}</p>
                  </div>
                </div>
                <div
                  className="mt-4 flex gap-0.5"
                  role="img"
                  aria-label={`${t.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className={cn(
                        "h-4 w-4",
                        s < t.rating ? "fill-ochre text-ochre" : "fill-transparent text-border",
                      )}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 leading-relaxed text-foreground">{t.quote}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground lg:hidden">Swipe to read more →</p>

          <TrustReviews />
        </div>
      </section>

      {/* Culture band */}
      <section className="relative overflow-hidden">
        <LazyImg
          {...responsiveProps(cultureImg, responsive.drums)}
          sizes="100vw"
          alt="A staff member in traditional-pattern uniform beside African paintings and art on display"
          width={1600}
          height={1067}
          className="h-[56svh] w-full object-cover lg:h-[64svh]"
        />
        <div className="absolute inset-0 flex items-center bg-ink/60">
          <div className="mx-auto w-full max-w-7xl px-5 text-bone lg:px-10">
            <Reveal>
              <p className="eyebrow text-ochre">Culture</p>
              <blockquote className="mt-6 max-w-2xl font-display text-[clamp(1.8rem,4vw,3rem)] italic leading-tight">
                Food. Music. Craft. Company.
              </blockquote>
              <Link
                to="/gallery"
                className="eyebrow mt-9 inline-block border border-bone/40 px-7 py-4 transition-colors hover:bg-bone/10"
              >
                Step inside Cultures
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Visit */}
      <section className="grain bg-secondary pb-16 pt-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-3 lg:gap-12 lg:px-10">
          <Reveal>
            <p className="eyebrow rule-ochre text-primary">Visit</p>
            <h2 className="mt-6 font-display text-3xl leading-tight">
              Come and find us in Hillside
            </h2>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-2">
            <dl className="grid gap-6 sm:grid-cols-3 sm:gap-8">
              <div>
                <dt className="eyebrow text-muted-foreground">Address</dt>
                <dd className="mt-3">
                  <a
                    href={business.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm leading-relaxed hover:text-primary"
                  >
                    {business.addressLine}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-muted-foreground">Phone</dt>
                <dd className="mt-3 space-y-1">
                  <a href={business.phoneHref} className="block text-sm hover:text-primary">
                    {business.phoneDisplay}
                  </a>
                  {business.phoneDisplay2 ? (
                    <a
                      href={business.phoneHref2 ?? undefined}
                      className="block text-sm hover:text-primary"
                    >
                      {business.phoneDisplay2}
                    </a>
                  ) : null}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-muted-foreground">Email</dt>
                <dd className="mt-3">
                  <a
                    href={`mailto:${business.email}`}
                    className="break-all text-sm hover:text-primary"
                  >
                    {business.email}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/reservations"
                className="eyebrow w-full bg-primary px-7 py-4 text-center text-primary-foreground sm:w-auto"
              >
                Reserve a table
              </Link>
              <a
                href={business.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="eyebrow w-full border border-border px-7 py-4 text-center sm:w-auto"
              >
                WhatsApp us
              </a>
              <Link
                to="/events"
                className="eyebrow w-full border border-border px-7 py-4 text-center sm:w-auto"
              >
                Enquire about an event
              </Link>
            </div>
          </Reveal>
        </div>
        <div className="mx-auto mt-12 max-w-7xl px-5 lg:mt-16 lg:px-10">
          <Reveal>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <p className="eyebrow rule-ochre text-primary">On the map</p>
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="eyebrow bg-primary px-7 py-4 text-primary-foreground transition-colors hover:bg-ember"
              >
                Get directions
              </a>
            </div>
            <LocationMap />
          </Reveal>
        </div>
      </section>

      <VideoTourModal
        open={tourOpen}
        onClose={() => setTourOpen(false)}
        src={entranceTour}
        poster={images.entranceBananaLeaves}
      />
    </>
  );
}
