import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ClosureBanner } from "@/components/closure-banner";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { OrderDrawer } from "@/components/order-drawer";
import { OrderProvider } from "@/lib/order";
import { siteSettingsQueryOptions } from "@/lib/site-settings-query";
import logoMark from "@/assets/logo-mark.png";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <img
          src={logoMark}
          alt="Cultures Resort"
          width={512}
          height={512}
          className="mx-auto h-16 w-16 rounded-full object-cover"
        />
        <p className="eyebrow mt-6 text-primary">404</p>
        <h1 className="mt-4 font-display text-4xl">This page isn't on the menu</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-8">
          <Link to="/" className="eyebrow bg-primary px-6 py-4 text-primary-foreground">
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl">This page didn't load</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Something went wrong on our end. You can try again or head back home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="eyebrow bg-primary px-6 py-4 text-primary-foreground"
          >
            Try again
          </button>
          <a href="/" className="eyebrow border border-border px-6 py-4">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  loader: async ({ context }) => {
    // Best-effort prefetch so there's usually no loading flash. Never lets
    // a failure here reach the router — useSiteSettings() has its own
    // static fallback for exactly this case, so a DB hiccup during SSR
    // must not crash the whole site over a non-critical prefetch.
    try {
      await context.queryClient.ensureQueryData(siteSettingsQueryOptions);
    } catch {
      // Swallowed on purpose — see comment above.
    }
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        name: "google-site-verification",
        content: "U18W25sd32DDZQb74gvqswGyt8wnVJHY3Lf4nCVVmBo",
      },
      { title: "Cultures Resort | African Hospitality Destination in Harare" },
      {
        name: "description",
        content:
          "Cultures Resort is an African hospitality destination in Hillside, Harare, offering traditional dining, weddings, roora, private celebrations and on-site or off-site catering.",
      },
      { property: "og:site_name", content: "Cultures Resort" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_ZW" },
      {
        property: "og:image",
        content: "https://culturesresort.co.zw/og-image.jpg",
      },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:image",
        content: "https://culturesresort.co.zw/og-image.jpg",
      },
      { name: "theme-color", content: "#2a1d13" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      // Google Fonts CSS is loaded without blocking first paint: it starts as
      // media="print" (non-blocking) and the inline script below flips it to
      // "all" once loaded. `display=swap` shows fallback text meanwhile, and
      // the <noscript> in RootShell covers visitors without JavaScript.
      {
        rel: "stylesheet",
        href: FONTS_HREF,
        media: "print",
        "data-font-swap": "",
      },
    ],
    scripts: [
      {
        children:
          "document.querySelectorAll('link[data-font-swap]').forEach(function(l){function s(){l.media='all'}if(l.sheet){s()}else{l.addEventListener('load',s)}})",
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          name: "Cultures Resort",
          servesCuisine: "Traditional African",
          description: "An African hospitality destination bringing people together through traditional dining, celebrations and catering in Hillside, Harare.",
          makesOffer: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Event hosting and celebrations" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "On-site and off-site catering" } },
          ],
          url: "https://culturesresort.co.zw/",
          image: "https://culturesresort.co.zw/assets/entrance-banana-leaves-CTmydJxm.jpg",
          telephone: "+263772951308",
          email: "culturesresort@gmail.com",
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "10:00",
            closes: "22:00",
          },
          sameAs: [
            "https://www.facebook.com/100057503797633",
            "https://www.instagram.com/culturesresort/",
            "https://www.tiktok.com/@culturesresort_hillside2",
          ],
          address: {
            "@type": "PostalAddress",
            streetAddress: "Corner Chiremba Road & Southey Road, Hillside",
            addressLocality: "Harare",
            addressCountry: "ZW",
          },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..700&family=DM+Sans:ital,wght@0,300..700;1,300..500&family=Manrope:wght@400..800&display=swap";

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <noscript>
          <link rel="stylesheet" href={FONTS_HREF} />
        </noscript>
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdmin = pathname.startsWith("/admin");

  return (
    <QueryClientProvider client={queryClient}>
      {isAdmin ? (
        /* Required: nested routes render here. */
        <Outlet />
      ) : (
        <OrderProvider>
          <a
            href="#main"
            className="eyebrow sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <SiteHeader />
          <ClosureBanner />
          <main id="main">
            <Outlet />
          </main>
          <SiteFooter />
          {/* Bottom bar covers the last strip of the page on mobile. */}
          <div className="h-16 lg:hidden" aria-hidden="true" />
          <MobileActionBar />
          <WhatsAppFab />
          <OrderDrawer />
        </OrderProvider>
      )}
    </QueryClientProvider>
  );
}
