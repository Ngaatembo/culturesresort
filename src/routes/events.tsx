import { createFileRoute } from "@tanstack/react-router";
import { FormPrivacyNotice } from "@/components/form-privacy-notice";
import { useEffect, useRef, useState } from "react";
import { Building2, Truck } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { Reveal } from "@/components/reveal";
import cateringBuffetLine from "@/assets/catering-buffet-line.jpg";
import { createBooking } from "@/lib/data/bookings";
import { listPublicEvents, type SiteEventRow } from "@/lib/data/site-events";
import { useSiteSettings } from "@/lib/site-settings-query";

export const Route = createFileRoute("/events")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://culturesresort.co.zw/events" }],
    meta: [
      { title: "Events, Functions & Catering | Cultures Resort, Harare" },
      {
        name: "description",
        content:
          "Birthdays, family gatherings, weddings, roora and functions at Cultures Resort, Hillside, Harare — hosted on the grounds or catered at your own venue.",
      },
      { property: "og:title", content: "Events, Functions & Catering | Cultures Resort" },
      {
        property: "og:description",
        content:
          "Group bookings, celebrations and off-site catering in and beyond an African garden setting in Harare.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Events,
});

const steps = [
  {
    n: "01",
    title: "Send your enquiry",
    body: "Tell us the occasion, the date you have in mind and roughly how many people.",
  },
  {
    n: "02",
    title: "The team replies",
    body: "Cultures Resort confirms what is possible for that date, seating and food.",
  },
  {
    n: "03",
    title: "Confirm by phone",
    body: "Nothing is held until the restaurant confirms it with you directly.",
  },
];

type Venue = "onsite" | "offsite";

const venueLabels: Record<Venue, string> = {
  onsite: "At Cultures Resort (on-site)",
  offsite: "At my venue (off-site catering)",
};

function Events() {
  const { business, eventTypes, visitDetails } = useSiteSettings();
  const [venue, setVenue] = useState<Venue>("onsite");
  const enquiryRef = useRef<HTMLDivElement>(null);

  // Deep links: /events#catering-offsite pre-selects off-site catering.
  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#catering-offsite") {
        setVenue("offsite");
        // No element carries this id — take the guest straight to the form.
        requestAnimationFrame(() =>
          enquiryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
        );
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const startEnquiry = (v: Venue) => {
    setVenue(v);
    enquiryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const [siteEvents, setSiteEvents] = useState<SiteEventRow[]>([]);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    listPublicEvents()
      .then(setSiteEvents)
      .catch(() => {
        // Non-critical — the enquiry form below still works fine either way.
      });
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Events & functions"
        title="Gatherings under the trees — or wherever you're hosting"
        intro="Birthdays, family gatherings, weddings, roora and business functions — host at Cultures Resort (groups up to 200 guests) or have the team cater at your own venue. Tell us what you have in mind and the team will come back to you directly."
        image={cateringBuffetLine}
        imageAlt="A Cultures Resort team member setting up a long line of chafing dishes on a buffet table under a tent, with stacks of plates ready"
      />

      <section id="catering" className="scroll-mt-20 bg-clay py-16 text-bone lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-ochre">Catering, wherever you need it</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] leading-tight">
              A family business, wherever the occasion takes us.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-bone/80 sm:text-lg">
              Catering is a big part of what this family business does — weddings, roora and
              traditional ceremonies, birthdays, family functions, and gatherings of every kind. If
              you'd rather host at your own venue, the team can bring the food and the fire to you.
              Wherever you're asked, that's where they'll go.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-12">
            {(
              [
                {
                  v: "onsite" as const,
                  Icon: Building2,
                  title: "Host at Cultures Resort",
                  body: "Bring your guests to the garden — Cultures Resort hosts groups up to 200 guests.",
                  cta: "Enquire about hosting here",
                },
                {
                  v: "offsite" as const,
                  Icon: Truck,
                  title: "Catering at your venue",
                  body: "Hosting at home, a hall or a ceremony venue? The team can bring the food and the fire to you.",
                  cta: "Enquire about off-site catering",
                },
              ] satisfies {
                v: Venue;
                Icon: typeof Truck;
                title: string;
                body: string;
                cta: string;
              }[]
            ).map(({ v, Icon, title, body, cta }, i) => (
              <Reveal key={v} delay={i * 90}>
                <div className="flex h-full flex-col rounded-2xl border border-bone/20 bg-bone/5 p-6 lg:p-8">
                  <Icon className="h-6 w-6 text-ochre" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-2xl">{title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-bone/80">{body}</p>
                  <button
                    type="button"
                    onClick={() => startEnquiry(v)}
                    className="eyebrow mt-6 rounded-full bg-bone px-6 py-3.5 text-ink transition-colors hover:bg-ochre"
                  >
                    {cta} →
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {siteEvents.length > 0 ? (
        <section className="bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-10">
            <Reveal>
              <p className="eyebrow rule-ochre text-primary">What's on</p>
              <h2 className="mt-3 font-display text-3xl lg:text-4xl">
                Coming up at Cultures Resort
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {siteEvents.map((e, i) => (
                <Reveal as="li" key={e.id} delay={i * 90}>
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                    {e.image_key ? (
                      <img
                        src={`/gallery-image/${e.image_key}`}
                        alt={e.title}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    ) : null}
                    <div className="flex flex-1 flex-col p-5">
                      {e.event_date ? <p className="eyebrow text-primary">{e.event_date}</p> : null}
                      <h3 className="mt-2 font-display text-xl">{e.title}</h3>
                      {e.description ? (
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                          {e.description}
                        </p>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section id="planning" className="scroll-mt-20 bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <Reveal>
            <p className="eyebrow rule-ochre text-primary">How planning works</p>
          </Reveal>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 90} className="border-t border-border pt-6">
                <span className="eyebrow text-primary">{s.n}</span>
                <h2 className="mt-3 font-display text-2xl">{s.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background pb-20 lg:pb-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow rule-ochre text-primary">What we can host</p>
            <ul className="mt-8 space-y-4 text-sm leading-relaxed text-muted-foreground">
              {eventTypes.map((t) => (
                <li
                  key={t}
                  className="border-b border-border pb-4 font-display text-lg text-foreground"
                >
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <p className="eyebrow rule-ochre text-primary">Practical details</p>
              <dl className="mt-6 space-y-3 text-sm">
                {visitDetails.map((d) => (
                  <div
                    key={d.label}
                    className="flex flex-col gap-1 border-b border-border pb-3 sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] sm:gap-4"
                  >
                    <dt className="text-muted-foreground">{d.label}</dt>
                    <dd className="text-foreground">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-10 border border-border bg-secondary p-6 text-sm leading-relaxed text-muted-foreground">
              <p className="eyebrow text-foreground">No published calendar or packages</p>
              <p className="mt-3">
                We don't list dates, prices or set packages here, because those change and we won't
                guess them. Send an enquiry or call and the restaurant will confirm what's possible.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={business.phoneHref} className="eyebrow border border-border px-7 py-4">
                Call {business.phoneDisplay}
              </a>
              {business.phoneDisplay2 ? (
                <a
                  href={business.phoneHref2 ?? undefined}
                  className="eyebrow border border-border px-7 py-4"
                >
                  Call {business.phoneDisplay2}
                </a>
              ) : null}
              <a
                href={business.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="eyebrow flex items-center justify-center gap-2 border border-border px-7 py-4 hover:bg-secondary"
              >
                <WhatsAppIcon className="h-4 w-4 text-leaf" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal
            delay={120}
            className="order-first lg:order-none lg:col-span-6 lg:col-start-7 lg:row-start-1"
          >
            <div
              id="enquiry"
              ref={enquiryRef}
              className="scroll-mt-24 border border-border bg-card p-6 sm:p-8 lg:p-10"
            >
              <h2 className="font-display text-3xl">Event enquiry</h2>
              <a
                href={`${business.whatsappHref}?text=${encodeURIComponent(
                  `Hello Cultures Resort, I'd like to enquire about an event. Where: ${venueLabels[venue]}\nType of event: \nDate: \nApprox. guests: `,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="eyebrow mt-6 flex items-center justify-center gap-2 rounded-full border border-border px-7 py-4 hover:bg-secondary"
              >
                <WhatsAppIcon className="h-4 w-4 text-leaf" aria-hidden="true" />
                Send your event enquiry on WhatsApp
              </a>
              <p className="mt-4 text-xs text-muted-foreground">
                Or leave your details below and the team will contact you.
              </p>
              {sent ? (
                <div className="mt-8 border-l-2 border-ochre bg-secondary p-6">
                  <p className="eyebrow text-primary">Enquiry received</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    Thank you — your event enquiry has been saved and the team will confirm with you
                    directly. To reach them sooner, call{" "}
                    <a href={business.phoneHref} className="text-primary underline">
                      {business.phoneDisplay}
                    </a>
                    {business.phoneDisplay2 ? (
                      <>
                        {" "}
                        or{" "}
                        <a
                          href={business.phoneHref2 ?? undefined}
                          className="text-primary underline"
                        >
                          {business.phoneDisplay2}
                        </a>
                      </>
                    ) : null}{" "}
                    or email{" "}
                    <a
                      href={`mailto:${business.email}`}
                      className="break-all text-primary underline"
                    >
                      {business.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="eyebrow mt-6 border border-border px-5 py-3"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form
                  className="mt-8 space-y-5"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const data = new FormData(e.currentTarget);
                    const name = String(data.get("name") ?? "").trim();
                    const phone = String(data.get("phone") ?? "").trim();
                    const venueArea = String(data.get("venueArea") ?? "").trim();
                    if (name.length < 2 || phone.length < 6) {
                      setError("Please add your name and a phone number we can reach you on.");
                      return;
                    }
                    setError(null);
                    setSubmitting(true);
                    try {
                      await createBooking({
                        data: {
                          eventType: String(data.get("type") ?? eventTypes[0]),
                          guestName: name,
                          guestPhone: phone,
                          eventDate: String(data.get("date") ?? "") || undefined,
                          guests: data.get("guests") ? Number(data.get("guests")) : undefined,
                          // Stored in the existing requirements column, shown in Admin → Events.
                          requirements:
                            `Venue: ${venueLabels[venue]}` +
                            (venue === "offsite" && venueArea ? ` — ${venueArea}` : ""),
                          message: String(data.get("message") ?? "").trim() || undefined,
                        },
                      });
                      setSent(true);
                    } catch (err) {
                      setError(
                        err instanceof Error
                          ? err.message
                          : "Could not send the enquiry. Please try again.",
                      );
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                >
                  <fieldset>
                    <legend className="eyebrow text-muted-foreground">
                      Where is it happening?
                    </legend>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      {(Object.keys(venueLabels) as Venue[]).map((v) => (
                        <label
                          key={v}
                          className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition-colors ${
                            venue === v
                              ? "border-primary bg-primary/5 text-foreground"
                              : "border-input text-muted-foreground hover:border-foreground/40"
                          }`}
                        >
                          <input
                            type="radio"
                            name="venue"
                            value={v}
                            checked={venue === v}
                            onChange={() => setVenue(v)}
                            className="accent-primary"
                          />
                          {venueLabels[v]}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  {venue === "offsite" ? (
                    <Field
                      label="Venue or area (optional)"
                      name="venueArea"
                      maxLength={120}
                      placeholder="e.g. your home, a hall or venue name"
                    />
                  ) : null}
                  <Field label="Your name" name="name" required maxLength={100} />
                  <Field label="Phone / WhatsApp" name="phone" type="tel" required maxLength={30} />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="eyebrow text-muted-foreground">Type of event</span>
                      <select
                        name="type"
                        className="mt-2 w-full border border-input bg-background px-4 py-3 text-sm rounded-full transition-colors focus:border-primary"
                      >
                        {eventTypes.map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </select>
                    </label>
                    <Field label="Approx. guests" name="guests" type="number" min={1} max={500} />
                  </div>
                  <Field label="Preferred date" name="date" type="date" />

                  <label className="block">
                    <span className="eyebrow text-muted-foreground">
                      Anything we should know? (optional)
                    </span>
                    <textarea
                      name="message"
                      rows={4}
                      maxLength={1000}
                      className="mt-2 w-full border border-input bg-background px-4 py-3 text-sm rounded-2xl transition-colors focus:border-primary"
                    />
                  </label>
                  {error ? (
                    <p role="alert" className="text-sm text-destructive">
                      {error}
                    </p>
                  ) : null}
                  <FormPrivacyNotice />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="eyebrow w-full rounded-full bg-primary px-7 py-5 transition-all duration-300 [transition-timing-function:var(--ease-premium)] hover:-translate-y-0.5 text-primary-foreground disabled:opacity-60"
                  >
                    {submitting ? "Sending…" : "Send enquiry"}
                  </button>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Your enquiry is saved and the team will confirm with you directly by phone or
                    WhatsApp.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  ...rest
}: { label: string; name: string; type?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="eyebrow text-muted-foreground">{label}</span>
      <input
        name={name}
        type={type}
        {...rest}
        className="mt-2 w-full border border-input bg-background px-4 py-3 text-sm rounded-full transition-colors focus:border-primary"
      />
    </label>
  );
}
