import { createFileRoute, Link } from "@tanstack/react-router";
import { FormPrivacyNotice } from "@/components/form-privacy-notice";
import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { images } from "@/lib/gallery";
import { useSlotImage } from "@/lib/homepage-images";
import { createEnquiry } from "@/lib/data/enquiries";
import { whatsappLink, whatsappMessages } from "@/lib/site-data";
import { useSiteSettings } from "@/lib/site-settings-query";

/** Google Maps place ID of the Cultures Resort listing (same one the site's
 * existing directions link uses). No API key is needed for these URLs. */
const CULTURES_PLACE_ID = "ChIJMTkSNeOlMRkRoK7kK4kZYbE";
const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=Cultures+Resort+Traditional+African+Restaurant,+Cnr+Chiremba+and+Southey+Rd,+Harare,+Zimbabwe&z=16&output=embed";
/** The owner's Google Business Profile link (shared by the owner). */
const MAPS_PROFILE_URL = "https://maps.app.goo.gl/CbSrSjdCuHcEEkoKA";
const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=Cultures+Resort%2C+Hillside%2C+Harare&destination_place_id=${CULTURES_PLACE_ID}`;

export const Route = createFileRoute("/contact")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://culturesresort.co.zw/contact" }],
    meta: [
      { title: "Contact & Directions | Cultures Resort, Hillside Harare" },
      {
        name: "description",
        content:
          "Cultures Resort, Corner Chiremba Road & Southey Road, Hillside, Harare. Call +263 77 295 1308 or email culturesresortzimbabwe@gmail.com.",
      },
      { property: "og:title", content: "Contact Cultures Resort, Harare" },
      {
        property: "og:description",
        content: "Find us on the corner of Chiremba and Southey Road, Hillside, Harare.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { business, openingHours } = useSiteSettings();
  const gardenImg = useSlotImage("garden", images.garden);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Corner Chiremba & Southey Road"
        intro="Hillside, Harare, Zimbabwe."
        image={gardenImg}
        imageAlt="Life-size zebra, giraffe and elephant sculptures on the lawn among picnic tables"
      />

      {/* Location: embedded Google Map of the verified listing, with directions */}
      <section id="map" className="bg-background pt-16 lg:pt-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-12 lg:items-end lg:gap-12 lg:px-10">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow rule-ochre text-primary">Find us</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05]">
              In Hillside, Harare
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{business.addressLine}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="eyebrow bg-primary px-7 py-4 text-center text-primary-foreground transition-colors hover:bg-ember"
              >
                Get directions
              </a>
              <a
                href={MAPS_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="eyebrow border border-border px-7 py-4 text-center transition-colors hover:bg-secondary"
              >
                Open in Google Maps
              </a>
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-8">
            <div className="relative overflow-hidden rounded-[var(--radius-frame)] border border-border bg-secondary">
              <iframe
                title="Map showing Cultures Resort at the corner of Chiremba Road and Southey Road, Hillside, Harare"
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[16/9]"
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
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow rule-ochre text-primary">Reach us</p>
            <dl className="mt-8 space-y-7">
              <div>
                <dt className="eyebrow text-muted-foreground">Address</dt>
                <dd className="mt-2">
                  <a
                    href={business.mapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="font-display text-xl leading-snug hover:text-primary"
                  >
                    {business.addressLine}
                  </a>
                  <span className="mt-2 block text-xs text-muted-foreground">
                    Opens in Google Maps
                  </span>
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-muted-foreground">Phone</dt>
                <dd className="mt-2 space-y-1">
                  <a
                    href={business.phoneHref}
                    className="block font-display text-xl hover:text-primary"
                  >
                    {business.phoneDisplay}
                  </a>
                  {business.phoneDisplay2 ? (
                    <a
                      href={business.phoneHref2 ?? undefined}
                      className="block font-display text-xl hover:text-primary"
                    >
                      {business.phoneDisplay2}
                    </a>
                  ) : null}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-muted-foreground">Email</dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${business.email}`}
                    className="break-all font-display text-xl hover:text-primary"
                  >
                    {business.email}
                  </a>
                  <span className="mt-2 block text-xs text-muted-foreground">
                    Also listed publicly as {business.emailAlt}
                  </span>
                </dd>
              </div>
            </dl>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              <a
                href={business.phoneHref}
                className="eyebrow bg-primary px-5 py-4 text-center text-primary-foreground"
              >
                Call
              </a>
              <a
                href={whatsappLink(whatsappMessages.general, business.whatsappNumber)}
                target="_blank"
                rel="noreferrer"
                className="eyebrow flex items-center justify-center gap-2 border border-border px-5 py-4 text-center hover:bg-secondary"
              >
                <WhatsAppIcon className="h-4 w-4 text-leaf" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={business.mapsHref}
                target="_blank"
                rel="noreferrer"
                className="eyebrow border border-border px-5 py-4 text-center"
              >
                Directions
              </a>
            </div>

            <div className="mt-8 border border-border">
              <iframe
                src={business.mapsEmbedHref}
                title="Map showing Cultures Resort, Hillside, Harare"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full"
              />
            </div>

            <div className="mt-12 border border-border bg-secondary p-6">
              <h2 className="eyebrow text-foreground">Opening hours</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {openingHours.map((h) => (
                  <li
                    key={h.day}
                    className="flex justify-between gap-6 border-b border-border/60 pb-2"
                  >
                    <span>{h.day}</span>
                    <span className="text-muted-foreground">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border border-border bg-secondary p-6">
              <h2 className="eyebrow text-foreground">Good to know</h2>
              {[
                {
                  label: "Dining & offerings",
                  items: [
                    "Dine-in, takeaway & catering",
                    "Outdoor seating",
                    "Alcohol, beer, cocktails & wine",
                    "Happy-hour drinks & food",
                    "Small plates, quick bite & all-you-can-eat",
                    "Vegetarian & vegan options",
                  ],
                },
                {
                  label: "Great for",
                  items: [
                    "Great cocktails, wine list & beer selection",
                    "Great coffee, tea & dessert",
                    "Breakfast, lunch, dinner & solo dining",
                    "Casual, cosy, romantic & upmarket atmosphere",
                    "Families, groups & tourists",
                    "Hosting groups & events up to 200 guests",
                  ],
                },
                {
                  label: "Access & payments",
                  items: [
                    "Guarded on-site parking",
                    "Wheelchair-accessible entrance, toilet, seating & car park",
                    "Assistive hearing loop",
                    "Kids' menu, good for birthdays",
                    "Cash, Ecocash, bank transfer & Visa accepted",
                  ],
                },
              ].map((group) => (
                <div key={group.label} className="mt-5 first:mt-4">
                  <p className="eyebrow text-xs text-primary">{group.label}</p>
                  <ul className="mt-2 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-ochre" aria-hidden="true">
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Reservations recommended for lunch & dinner. Call to confirm before travelling.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <div className="border border-border bg-card p-8 lg:p-10">
              <h2 className="font-display text-3xl">Send an enquiry</h2>
              <a
                href={`${business.whatsappHref}?text=${encodeURIComponent("Hello Cultures Resort, I have a question: ")}`}
                target="_blank"
                rel="noreferrer"
                className="eyebrow mt-6 flex items-center justify-center gap-2 rounded-full border border-border px-7 py-4 hover:bg-secondary"
              >
                <WhatsAppIcon className="h-4 w-4 text-leaf" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <p className="mt-4 text-xs text-muted-foreground">
                Or leave your details below and the team will get back to you.
              </p>
              {sent ? (
                <div className="mt-8 border-l-2 border-ochre bg-secondary p-6">
                  <p className="eyebrow text-primary">Message received</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    Thank you — your message has been saved and the team will get back to you. To
                    reach them sooner, call{" "}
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
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  className="mt-8 space-y-5"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const data = new FormData(e.currentTarget);
                    const name = String(data.get("name") ?? "").trim();
                    const body = String(data.get("message") ?? "").trim();
                    const phone = String(data.get("phone") ?? "").trim();
                    if (name.length < 2 || phone.length < 6 || body.length < 5) {
                      setError("Please add your name, a phone number and a short message.");
                      return;
                    }
                    setError(null);
                    setSubmitting(true);
                    try {
                      await createEnquiry({
                        data: {
                          name,
                          phone,
                          message: body,
                        },
                      });
                      setSent(true);
                    } catch (err) {
                      setError(
                        err instanceof Error
                          ? err.message
                          : "Could not send the message. Please try again.",
                      );
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                >
                  <label className="block">
                    <span className="eyebrow text-muted-foreground">Your name</span>
                    <input
                      name="name"
                      required
                      maxLength={100}
                      className="mt-2 w-full border border-input bg-background px-4 py-3 text-sm rounded-full transition-colors focus:border-primary"
                    />
                  </label>
                  <label className="block">
                    <span className="eyebrow text-muted-foreground">Phone / WhatsApp</span>
                    <input
                      name="phone"
                      type="tel"
                      required
                      maxLength={30}
                      className="mt-2 w-full border border-input bg-background px-4 py-3 text-sm rounded-full transition-colors focus:border-primary"
                    />
                  </label>
                  <label className="block">
                    <span className="eyebrow text-muted-foreground">Message</span>
                    <textarea
                      name="message"
                      rows={5}
                      maxLength={1000}
                      required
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
                    {submitting ? "Sending…" : "Send message"}
                  </button>
                </form>
              )}
            </div>

            <div className="mt-6 border border-border bg-secondary p-6">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Booking a table instead?{" "}
                <Link to="/reservations" className="text-primary underline">
                  Request a reservation
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
