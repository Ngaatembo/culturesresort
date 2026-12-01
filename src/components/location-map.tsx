import { MapPin } from "lucide-react";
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
        {/* The listing name, as on Google Maps — tap to open the location there. */}
        <a
          href={MAPS_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute left-3 top-3 flex max-w-[calc(100%-1.5rem)] items-center gap-3 rounded-2xl bg-background/95 py-2.5 pl-3 pr-4 text-left shadow-lg backdrop-blur transition-transform hover:-translate-y-0.5 sm:left-4 sm:top-4"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block text-base font-bold uppercase tracking-wide text-foreground">
              Cultures Resort
            </span>
            <span className="block text-xs text-muted-foreground">
              Traditional African Restaurant
            </span>
            <span className="mt-0.5 block text-xs font-semibold text-primary">
              Open in Google Maps →
            </span>
          </span>
        </a>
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
