import { Reveal } from "@/components/reveal";
import { ParallaxImage } from "@/components/parallax-image";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  imagePosition,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image: string;
  imageAlt: string;
  /** CSS object-position keyword for the background image — use when a
      portrait-shaped photo needs its subject kept in frame inside this
      wide, short hero container (default centers the crop). */
  imagePosition?: "center" | "bottom" | "top";
}) {
  return (
    <section className="hero-frame relative flex min-h-[62svh] items-end overflow-hidden">
      <ParallaxImage strength={36} className="absolute inset-0 h-full w-full">
        <img
          src={image}
          alt={imageAlt}
          className={cn(
            "breathe h-[120%] w-full object-cover",
            imagePosition === "bottom" && "object-bottom",
            imagePosition === "top" && "object-top",
          )}
          fetchPriority="high"
        />
      </ParallaxImage>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-32 text-bone lg:px-10 lg:pb-20">
        <Reveal>
          <p className="eyebrow text-ochre">{eyebrow}</p>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.4rem,6.5vw,5rem)] leading-[0.98]">
            {title}
          </h1>
          {intro ? <p className="mt-6 max-w-xl leading-relaxed text-bone/80">{intro}</p> : null}
        </Reveal>
      </div>
    </section>
  );
}
