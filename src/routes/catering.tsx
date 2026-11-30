import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FormPrivacyNotice } from "@/components/form-privacy-notice";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import cateringBuffetLine from "@/assets/catering-buffet-line.jpg";
import { createBooking } from "@/lib/data/bookings";
import { useSiteSettings } from "@/lib/site-settings-query";

export const Route = createFileRoute("/catering")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://culturesresort.co.zw/catering" }],
    meta: [
      { title: "Catering Services | Cultures Resort, Harare" },
      {
        name: "description",
        content:
          "Catering by Cultures Resort for weddings, roora, birthdays, family gatherings and corporate functions — at Cultures or your own venue in Harare and beyond.",
      },
      { property: "og:title", content: "Catering Services | Cultures Resort" },
      {
        property: "og:description",
        content: "Bring Cultures food and hospitality to your occasion, at the resort or at your own venue.",
      },
    ],
  }),
  component: Catering,
});

function Catering() {
  const { business } = useSiteSettings();
  const [sent, setSent] = useState(false);
  const [reference, setReference] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="Catering by Cultures"
        title="Bring people together. We'll bring the food."
        intro="From family celebrations and traditional ceremonies to corporate gatherings, Cultures provides catering at the resort and at your own venue. Tell us about your occasion and the team will discuss the right arrangements with you."
        image={cateringBuffetLine}
        imageAlt="A buffet prepared by the Cultures Resort team for a gathering"
      />

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <Reveal className="max-w-3xl">
            <p className="eyebrow rule-ochre text-primary">Catering that travels</p>
            <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.25rem)] leading-tight">
              Food and hospitality for the occasions that matter.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Hosting at Cultures or planning a gathering somewhere else? The team can discuss
              catering for weddings, roora, birthdays, family occasions and business functions.
              Share your date, location and guest numbers so they can understand what you need.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal className="border border-border bg-card p-7 lg:p-9">
              <p className="eyebrow text-primary">At Cultures Resort</p>
              <h3 className="mt-4 font-display text-2xl">A place to gather.</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Plan your occasion at Cultures and discuss food, guest numbers and arrangements
                directly with the team.
              </p>
              <a href="/events" className="eyebrow mt-7 inline-block border-b border-primary pb-2 text-primary">
                Explore events & celebrations →
              </a>
            </Reveal>
            <Reveal delay={100} className="border border-border bg-card p-7 lg:p-9">
              <p className="eyebrow text-primary">At your venue</p>
              <h3 className="mt-4 font-display text-2xl">Cultures comes to you.</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                If your event is taking place elsewhere, tell the team where and when. They can
                discuss the catering arrangements for your occasion.
              </p>
              <a href="#catering-enquiry" className="eyebrow mt-7 inline-block border-b border-primary pb-2 text-primary">
                Request catering →
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="catering-enquiry" className="bg-secondary py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow rule-ochre text-primary">Start a conversation</p>
            <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] leading-tight">
              Tell us about your occasion.
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Share a few details and the Cultures team will contact you to discuss availability,
              menu options and a suitable quotation. Sending an enquiry does not confirm a booking.
            </p>
            <div className="mt-8 space-y-3 text-sm">
              <a href={business.phoneHref} className="block text-primary underline underline-offset-4">
                Call {business.phoneDisplay}
              </a>
              <a href={"mailto:" + business.email} className="block text-primary underline underline-offset-4">
                {business.email}
              </a>
              <a
                href={business.whatsappHref + "?text=" + encodeURIComponent("Hello Cultures Resort, I would like to enquire about catering. Occasion: ")}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-primary underline underline-offset-4"
              >
                <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6 lg:col-start-7">
            <div className="border border-border bg-card p-7 lg:p-10">
              {sent ? (
                <div className="border-l-2 border-ochre bg-secondary p-6">
                  <p className="eyebrow text-primary">Catering enquiry received</p>
                  {reference !== null ? (
                    <p className="mt-3 text-sm font-medium">Your reference: #{reference}</p>
                  ) : null}
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    Thank you. The team has received your request and will contact you to discuss
                    the details. Your catering is not confirmed until the team agrees the
                    arrangements with you.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setReference(null);
                    }}
                    className="eyebrow mt-6 border border-border px-5 py-3"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form
                  className="space-y-5"
                  onSubmit={async (event) => {
                    event.preventDefault();
                    const form = new FormData(event.currentTarget);
                    const name = String(form.get("name") ?? "").trim();
                    const phone = String(form.get("phone") ?? "").trim();
                    const service = String(form.get("service") ?? "At my venue");
                    const location = String(form.get("location") ?? "").trim();
                    const occasion = String(form.get("occasion") ?? "Other occasion");
                    const date = String(form.get("date") ?? "");
                    const guestsValue = String(form.get("guests") ?? "");
                    const guests = guestsValue ? Number(guestsValue) : undefined;
                    const message = String(form.get("message") ?? "").trim();

                    if (name.length < 2 || phone.replaceAll(" ", "").replaceAll("+", "").replaceAll("-", "").length < 8) {
                      setError("Please enter your name and a phone number the team can reach.");
                      return;
                    }
                    if (service === "At my venue" && location.length < 3) {
                      setError("Please tell us where your event will take place.");
                      return;
                    }
                    if (guestsValue && (!Number.isInteger(guests) || (guests ?? 0) < 1 || (guests ?? 0) > 1000)) {
                      setError("Please enter a guest number between 1 and 1,000.");
                      return;
                    }

                    setError(null);
                    setSubmitting(true);
                    try {
                      const result = await createBooking({
                        data: {
                          eventType: "Catering enquiry - " + occasion,
                          guestName: name,
                          guestPhone: phone,
                          eventDate: date || undefined,
                          guests,
                          requirements: [
                            "Service: " + service,
                            location ? "Event location: " + location : "Event location: Cultures Resort",
                          ].join(" | "),
                          message: message || undefined,
                        },
                      });
                      setReference(result.bookingId);
                      setSent(true);
                    } catch (submitError) {
                      setError(
                        submitError instanceof Error
                          ? submitError.message
                          : "Could not send your enquiry. Please try again.",
                      );
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                >
                  <label className="block">
                    <span className="eyebrow text-muted-foreground">Your name</span>
                    <input name="name" required maxLength={100} autoComplete="name" className="mt-2 w-full rounded-full border border-input bg-background px-4 py-3 text-sm" />
                  </label>
                  <label className="block">
                    <span className="eyebrow text-muted-foreground">Phone / WhatsApp</span>
                    <input name="phone" type="tel" required maxLength={30} autoComplete="tel" className="mt-2 w-full rounded-full border border-input bg-background px-4 py-3 text-sm" />
                  </label>
                  <label className="block">
                    <span className="eyebrow text-muted-foreground">Where is the catering needed?</span>
                    <select name="service" defaultValue="At my venue" className="mt-2 w-full rounded-full border border-input bg-background px-4 py-3 text-sm">
                      <option>At my venue</option>
                      <option>At Cultures Resort</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="eyebrow text-muted-foreground">Event location</span>
                    <input name="location" maxLength={200} placeholder="Suburb, town or venue name (required for off-site catering)" className="mt-2 w-full rounded-full border border-input bg-background px-4 py-3 text-sm" />
                  </label>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="eyebrow text-muted-foreground">Occasion</span>
                      <select name="occasion" className="mt-2 w-full rounded-full border border-input bg-background px-4 py-3 text-sm">
                        <option>Wedding or roora</option>
                        <option>Birthday or private celebration</option>
                        <option>Family gathering</option>
                        <option>Corporate function</option>
                        <option>Other occasion</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="eyebrow text-muted-foreground">Approximate guests</span>
                      <input name="guests" type="number" min={1} max={1000} inputMode="numeric" className="mt-2 w-full rounded-full border border-input bg-background px-4 py-3 text-sm" />
                    </label>
                  </div>
                  <label className="block">
                    <span className="eyebrow text-muted-foreground">Preferred date</span>
                    <input name="date" type="date" className="mt-2 w-full rounded-full border border-input bg-background px-4 py-3 text-sm" />
                  </label>
                  <label className="block">
                    <span className="eyebrow text-muted-foreground">Tell us what you have in mind (optional)</span>
                    <textarea name="message" rows={4} maxLength={1000} placeholder="Menu preferences, service style, dietary requirements or other details…" className="mt-2 w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm" />
                  </label>
                  {error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null}
                  <FormPrivacyNotice />
                  <button type="submit" disabled={submitting} className="eyebrow w-full rounded-full bg-primary px-7 py-5 text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60">
                    {submitting ? "Sending…" : "Send catering enquiry"}
                  </button>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    The team will contact you to discuss availability and a quotation. This form does not confirm a booking.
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
