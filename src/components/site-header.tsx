import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { useOrder } from "@/lib/order";
import { navLinks, whatsappLink, whatsappMessages } from "@/lib/site-data";
import { useSiteSettings } from "@/lib/site-settings-query";
import { useSlotImage } from "@/lib/homepage-images";
import { cn } from "@/lib/utils";
import logoMark from "@/assets/logo-mark.png";
import { responsive, responsiveProps } from "@/lib/responsive-images";
import "../ui-refinements.css";

export function SiteHeader() {
  const { business } = useSiteSettings();
  const logoSrc = useSlotImage("logo_mark", logoMark);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count, openDrawer } = useOrder();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled || open
          ? "bg-background/95 border-b border-border backdrop-blur"
          : "bg-gradient-to-b from-ink/70 to-transparent",
      )}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 lg:px-10">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className={cn(
            "flex min-w-0 items-center gap-3 leading-none transition-colors",
            scrolled || open ? "text-foreground" : "text-bone",
          )}
        >
          <img
            {...responsiveProps(logoSrc, responsive.logoMark)}
            alt=""
            aria-hidden="true"
            width={40}
            height={40}
            className="h-8 w-8 shrink-0 rounded-full sm:h-10 sm:w-10"
          />
          <span className="min-w-0 overflow-hidden">
            <span className="block truncate font-display text-base tracking-tight sm:text-lg lg:text-xl">
              Cultures Resort
            </span>
            <span className="eyebrow mt-1 block truncate text-[0.5rem] opacity-70 sm:text-[0.6rem]">
              Traditional African Restaurant
            </span>
          </span>
        </Link>

        <nav className="hidden items-center lg:flex" aria-label="Main">
          <div className="flex items-center gap-5 xl:gap-6">
            {/* "Home" is left to the logo on desktop to keep the bar on one line. */}
            {navLinks
              .filter((l) => l.to !== "/")
              .map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  activeOptions={{ exact: l.to === "/" }}
                  className={cn(
                    "eyebrow whitespace-nowrap transition-opacity hover:opacity-100",
                    scrolled ? "text-foreground/80" : "text-bone/85",
                  )}
                  activeProps={{
                    className:
                      "!opacity-100 underline decoration-ochre decoration-2 underline-offset-8",
                  }}
                >
                  {l.to === "/events" ? (
                    <>
                      <span className="xl:hidden">Events</span>
                      <span className="hidden xl:inline">{l.label}</span>
                    </>
                  ) : (
                    l.label
                  )}
                </Link>
              ))}
          </div>
          <div
            className={cn(
              "ml-5 flex items-center gap-3 border-l pl-5 xl:ml-6 xl:pl-6",
              scrolled ? "border-border" : "border-bone/25",
            )}
          >
            <button
              type="button"
              onClick={openDrawer}
              className={cn(
                "eyebrow flex items-center gap-2 border px-4 py-3 transition-colors",
                scrolled ? "border-border text-foreground" : "border-bone/40 text-bone",
              )}
              aria-label="Open your enquiry list"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Order
              {count > 0 ? (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-ochre px-1 text-[0.6rem] text-ink">
                  {count}
                </span>
              ) : null}
            </button>
            <Link
              to="/reservations"
              className="eyebrow whitespace-nowrap bg-primary px-5 py-3 text-primary-foreground transition-colors hover:bg-ember"
            >
              Reserve a table
            </Link>
          </div>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className={cn(
            "relative h-11 w-11 lg:hidden",
            scrolled || open ? "text-foreground" : "text-bone",
          )}
        >
          <span
            className={cn(
              "absolute left-1/2 block h-px w-6 -translate-x-1/2 bg-current transition-all duration-300",
              open ? "top-1/2 rotate-45" : "top-[38%]",
            )}
          />
          <span
            className={cn(
              "absolute left-1/2 top-1/2 block h-px w-6 -translate-x-1/2 bg-current transition-all duration-300",
              open ? "opacity-0" : "opacity-100",
            )}
          />
          <span
            className={cn(
              "absolute left-1/2 block h-px w-6 -translate-x-1/2 bg-current transition-all duration-300",
              open ? "top-1/2 -rotate-45" : "top-[62%]",
            )}
          />
        </button>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "grid overflow-hidden bg-background transition-[max-height,opacity] duration-500 lg:hidden",
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="flex flex-col px-5 pb-8 pt-2" aria-label="Mobile">
          {navLinks.map((l, i) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: `${i * 40}ms` }}
              className={cn(
                "border-b border-border py-4 font-display text-2xl transition-all duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
              )}
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/reservations"
            onClick={() => setOpen(false)}
            className="eyebrow mt-6 bg-primary px-5 py-4 text-center text-primary-foreground"
          >
            Reserve a table
          </Link>
          <a
            href={whatsappLink(whatsappMessages.general, business.whatsappNumber)}
            target="_blank"
            rel="noreferrer"
            className="eyebrow mt-3 flex items-center justify-center gap-3 border border-border px-5 py-4 text-center"
          >
            <WhatsAppIcon className="h-4 w-4 text-leaf" aria-hidden="true" />
            Chat on WhatsApp
          </a>
          <a
            href={business.mapsHref}
            target="_blank"
            rel="noreferrer"
            className="eyebrow mt-3 border border-border px-5 py-4 text-center"
          >
            Get directions
          </a>
        </nav>
      </div>
    </header>
  );
}
