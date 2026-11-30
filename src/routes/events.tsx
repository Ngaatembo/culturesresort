import { createFileRoute } from "@tanstack/react-router";
import { FormPrivacyNotice } from "@/components/form-privacy-notice";
import { useEffect, useState } from "react";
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
      { title: "Events & Celebrations | Cultures Resort, Harare" },
      {
        name: "description",
        content:
          "Weddings, roora, birthdays and private functions at Cultures Resort in Hillside, Harare. Explore the setting and enquire about hosting your occasion.",
      },
      { property: "og:title", content: "Events, Functions & Catering | Cultures Resort" },
      {
        property: "og:description",
        content:
          "Bring people together for weddings, roora, birthdays and private functions in an African garden setting in Harare.",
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

function Events() {
  const { business, eventTypes, visitDetails } = useSiteSettings();
  const [siteEvents, setSiteEvents] = useState<SiteEventRow[]>([]);
  const [sent, setSent] = useState(false);
  const [bookingReference, setBookingReference] = useState<number | null>(null);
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
        eyebrow="Events & celebrations"
        title="A setting for the moments that bring people together"
        intro="From weddings and roora to birthdays, family gatherings and business functions, Cultures offers a welcoming setting for occasions worth sharing. Tell the team what you have in mind and they will discuss the arrangements with you."
        image={cateringBuffetLine}
        imageAlt="A Cultures Resort team member setting up a long line of chafing dishes on a buffet table under a tent, with stacks of plates ready"
      />

      <section className="bg-clay py-16 text-bone lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-ochre">Gather together</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] leading-tight">
              Your occasion, thoughtfully hosted.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-bone/80 sm:text-lg">
              From weddings and roora to birthdays, family gatherings and business functions,
              Cultures offers a welcoming setting for occasions worth sharing. Tell the team what
              you have in mind and they will discuss the arrangements with you.
            </p>
            <a href="/catering" className="eyebrow mt-7 inline-flex border-b border-ochre pb-2 text-ochre">
              Looking for catering at your venue? Explore catering →
            </a>
          </Reveal>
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

      <section className="bg-background py-16 lg:py-20">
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

      <section id="event-enquiry" className="bg-background pb-20 lg:pb-28">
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

          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <div className="border border-border bg-card p-8 lg:p-10">
              <h2 className="font-display text-3xl">Event enquiry</h2>
              <a
                href={`${business.whatsappHref}?text=${encodeURIComponent(
                  "Hello Cultures Resort, I'd like to enquire about an event. Type of event: \nDate: \nApprox. guests: ",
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
                  {bookingReference !== null ? (
                    <p className="mt-2 text-sm font-medium text-foreground">
                      Your reference: #{bookingReference}
                    </p>
                  ) : null}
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
                    onClick={() => {
                      setSent(false);
                      setBookingReference(null);
                    }}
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
                    if (name.length < 2 || phone.length < 6) {
                      setError("Please add your name and a phone number we can reach you on.");
                      return;
                    }
                    setError(null);
                    setSubmitting(true);
                    try {
                      const result = await createBooking({
                        data: {
                          eventType: String(data.get("type") ?? eventTypes[0]),
                          guestName: name,
                          guestPhone: phone,
                          eventDate: String(data.get("date") ?? "") || undefined,
                          guests: data.get("guests") ? Number(data.get("guests")) : undefined,
                          requirements: `Venue preference: ${String(data.get("venue") ?? "Not sure yet")}`,
                          message: String(data.get("message") ?? "").trim() || undefined,
                        },
                      });
                      setBookingReference(result.bookingId);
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
                    <span className="eyebrow text-muted-foreground">Where would you like to host?</span>
                    <select
                      name="venue"
                      defaultValue="Not sure yet"
                      className="mt-2 w-full border border-input bg-background px-4 py-3 text-sm rounded-full transition-colors focus:border-primary"
                    >
                      <option>At Cultures Resort</option>
                      <option>At my venue (off-site catering)</option>
                      <option>Not sure yet</option>
                    </select>
                  </label>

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
