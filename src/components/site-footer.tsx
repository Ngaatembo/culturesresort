import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Facebook, Instagram } from "lucide-react";
import { TikTokIcon } from "@/components/tiktok-icon";
import { XIcon } from "@/components/x-icon";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { WEBAURA_URL, whatsappLink, whatsappMessages } from "@/lib/site-data";
import webauraMark from "@/assets/webaura-mark.webp";
import { useSiteSettings } from "@/lib/site-settings-query";
import { useSlotImage } from "@/lib/homepage-images";
import logoFull from "@/assets/logo-full.png";
import { responsive, responsiveProps } from "@/lib/responsive-images";

/**
 * Simplified per the brand brief (Section 24): brand + tagline + contact,
 * then three action links (Reserve / Directions / WhatsApp), then social
 * icons, then copyright. Deliberately drops the old "Explore" sitemap
 * column — those links already live in the header and the mobile action
 * bar, and the brief calls for an elegant, spacious footer rather than a
 * third navigation surface repeating the same links.
 */
export function SiteFooter() {
  const { business, socialLinks } = useSiteSettings();
  const logoSrc = useSlotImage("logo_full", logoFull);
  return (
    <footer className="bg-ink text-bone">
      <div className="mx-auto max-w-3xl px-5 py-20 text-center lg:px-10 lg:py-28">
        <img
          {...responsiveProps(logoSrc, responsive.logoFull)}
          loading="lazy"
          alt="Cultures Resort — African Traditional Restaurant"
          width={1254}
          height={1254}
          className="mx-auto h-40 w-40 rounded-3xl object-cover shadow-lift lg:h-48 lg:w-48"
        />

        <address className="mt-8 space-y-1.5 text-sm not-italic leading-relaxed text-bone/75">
          <a
            href={business.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:text-ochre"
          >
            {business.addressLine}
          </a>
          <a href={business.phoneHref} className="block hover:text-ochre">
            {business.phoneDisplay}
          </a>
          {business.phoneDisplay2 ? (
            <a href={business.phoneHref2 ?? undefined} className="block hover:text-ochre">
              {business.phoneDisplay2}
            </a>
          ) : null}
          <a href={`mailto:${business.email}`} className="block hover:text-ochre">
            {business.email}
          </a>
        </address>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link to="/reservations" className="eyebrow bg-primary px-7 py-4 text-primary-foreground">
            Reserve a table
          </Link>
          <a
            href={business.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow hidden border border-bone/30 px-7 py-4 hover:bg-bone/10 lg:inline-flex"
          >
            Get directions
          </a>
          <a
            href={whatsappLink(whatsappMessages.general, business.whatsappNumber)}
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow hidden items-center gap-2 border border-bone/30 px-7 py-4 hover:bg-bone/10 lg:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
        </div>

        <div className="mt-9 flex items-center justify-center gap-5">
          {socialLinks.instagram && (
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cultures Resort on Instagram"
              className="hover:text-ochre"
            >
              <Instagram className="h-5 w-5" aria-hidden="true" />
            </a>
          )}
          {socialLinks.facebook && (
            <a
              href={socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cultures Resort on Facebook"
              className="hover:text-ochre"
            >
              <Facebook className="h-5 w-5" aria-hidden="true" />
            </a>
          )}
          {socialLinks.tiktok && (
            <a
              href={socialLinks.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cultures Resort on TikTok"
              className="hover:text-ochre"
            >
              <TikTokIcon className="h-5 w-5" />
            </a>
          )}
          {socialLinks.x && (
            <a
              href={socialLinks.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Cultures Resort on X"
              className="hover:text-ochre"
            >
              <XIcon className="h-5 w-5" />
            </a>
          )}
        </div>
      </div>
      <div className="border-t border-bone/10 px-5 py-6 text-center text-xs text-bone/60 lg:px-10">
        © {new Date().getFullYear()} Cultures Resort, Harare.
        <span aria-hidden="true"> · </span>
        <Link to="/privacy" className="underline underline-offset-2 hover:text-ochre">
          Privacy Policy
        </Link>
        <span aria-hidden="true"> · </span>
        <Link to="/terms" className="underline underline-offset-2 hover:text-ochre">
          Terms
        </Link>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-[0.7rem] tracking-wide text-bone/45">
          <span>Website designed &amp; developed by</span>
          <a
            href={WEBAURA_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WebAura (opens in a new tab)"
            className="group inline-flex items-center gap-1 rounded-sm font-semibold tracking-normal transition-opacity hover:opacity-100 focus-visible:opacity-100 opacity-90"
          >
            <img
              src={webauraMark}
              alt=""
              aria-hidden="true"
              width={18}
              height={10}
              loading="lazy"
              className="h-2.5 w-auto"
            />
            <span className="text-[0.78rem]">
              <span className="text-[#e8edf5]">Web</span>
              <span className="bg-gradient-to-r from-[#1263ff] to-[#28d2ff] bg-clip-text text-transparent">
                Aura
              </span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-3 w-3 text-[#28d2ff] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </p>
      </div>
    </footer>
  );
}
