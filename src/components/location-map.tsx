import { MAPS_EMBED_URL, MAPS_PROFILE_URL } from "@/lib/site-data";
import { cn } from "@/lib/utils";

/** Embedded Google Map of the Cultures Resort listing, in a soft rounded frame, with a fallback link. */
export function LocationMap({ className }: { className?: string }) {
  return (
    <div>
      <div
        className={cn(
          "relative overflow-hidden rounded-[var(--radius-frame)] border border-border bg-secondary shadow-[0_30px_60px_-35px_rgba(43,33,26,0.5)]",
          className,
        )}
      >
        <iframe
          title="Map showing Cultures Resort at the corner of Chiremba Road and Southey Road, Hillside, Harare"
          src={MAPS_EMBED_URL}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="block aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[21/9]"
        />
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Map not loading?{" "}
        <a
          href={MAPS_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline underline-offset-2"
        >
          Open Cultures Resort in Google Maps
        </a>
        .
      </p>
    </div>
  );
}
