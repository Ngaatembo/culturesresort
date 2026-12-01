import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { ExperienceGrid } from "@/components/experience-grid";
import { images } from "@/lib/gallery";
import { useSlotImage } from "@/lib/homepage-images";

export const Route = createFileRoute("/our-story")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://culturesresort.co.zw/our-story" }],
    meta: [
      { title: "Our Story | Cultures Resort, Harare" },
      {
        name: "description",
        content:
          "How Cultures Resort became a traditional African dining and cultural destination in Hillside, Harare — food, craft, garden and hospitality.",
      },
      { property: "og:title", content: "Our Story | Cultures Resort" },
      {
        property: "og:description",
        content:
          "A traditional African restaurant built around shared food, craft and open air in Harare.",
      },
    ],
  }),
  component: OurStory,
});

function OurStory() {
  const foodImg = useSlotImage("food", images.meatOverOpenCoals);
  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title="Built around a table, not a trend"
        intro="Cultures Resort is a traditional African restaurant in Hillside, Harare — a place for food, craft and company."
        image={images.staffPotOnHead}
        imageAlt="A staff member in traditional dress balancing a clay pot on her head at the resort's entrance"
      />

      <section className="grain bg-background py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-7">
            <div className="space-y-7 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p className="font-display text-2xl leading-snug text-foreground sm:text-3xl">
                Cultures Resort started as a family's idea — that African food deserved a place to
                be served the way it is at home: generously, unhurried, in the open air.
              </p>
              <p>
                The name was not an afterthought. The family chose it deliberately, to say plainly
                what they stand for — African heritage, held with pride, from the food on the plate
                to the craft on the walls.
              </p>
              <p>
                Cultures Resort stands on the corner of Chiremba and Southey Road, on the Hillside
                side of Harare. The grounds were shaped as much by the trees already growing there
                as by any plan: seating follows shade, the fire sits where the smoke can lift, and
                guests move between the two as the day cools.
              </p>
              <p>
                The kitchen works with traditional recipes and traditional drinks — every guest is
                welcomed with a cup of maheu the moment they arrive. Nothing is rushed to the table
                before it is ready. Around it, carved wood, woven fibre and hand-dyed cloth from
                across the continent are part of the fabric of the place, not decoration added
                afterwards.
              </p>
              <p className="border-l-2 border-ochre pl-6 text-foreground">
                Established in 2018 and still run by the family that founded it, Cultures Resort
                brings traditional African food, hospitality and culture together in a relaxed
                outdoor setting in Harare.
              </p>
            </div>
          </Reveal>

          <Reveal delay={140} className="lg:col-span-4 lg:col-start-9">
            <div className="border border-border bg-card p-8">
              <p className="eyebrow rule-ochre text-primary">What we hold to</p>
              <ul className="mt-6 space-y-5 text-sm leading-relaxed text-muted-foreground">
                <li>
                  <strong className="block font-display text-lg text-foreground">
                    Traditional African Food
                  </strong>
                  African dishes prepared with care, tradition and time.
                </li>
                <li>
                  <strong className="block font-display text-lg text-foreground">
                    Open-Air Experience
                  </strong>
                  Garden seating, shade, fire and nature instead of an ordinary dining room.
                </li>
                <li>
                  <strong className="block font-display text-lg text-foreground">
                    Culture &amp; Craft
                  </strong>
                  African art, handmade objects and cultural details throughout the experience.
                </li>
                <li>
                  <strong className="block font-display text-lg text-foreground">
                    African Hospitality
                  </strong>
                  A welcoming space created for family, friends and shared experiences.
                </li>
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  to="/reservations"
                  className="eyebrow bg-primary px-6 py-4 text-center text-primary-foreground transition-colors hover:bg-ember"
                >
                  Reserve a table
                </Link>
                <Link
                  to="/events"
                  hash="enquiry"
                  className="eyebrow border border-border px-6 py-4 text-center transition-colors hover:bg-secondary"
                >
                  Plan an event or catering
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Food Experience */}
      <section className="bg-secondary py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="eyebrow rule-ochre text-primary">The kitchen</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3rem)] leading-tight">
              Food with a story.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Traditional African flavours, prepared with care and served as part of the Cultures
              experience.
            </p>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <Reveal className="col-span-2 row-span-2 overflow-hidden rounded-2xl">
              <img
                src={foodImg}
                alt="Grilled meat at Cultures Resort, cooking on the grate above glowing coals and open flame"
                loading="lazy"
                className="h-full min-h-64 w-full object-cover object-bottom sm:min-h-full"
              />
            </Reveal>
            <Reveal delay={90} className="overflow-hidden rounded-2xl">
              <img
                src={images.goatChopsPlate}
                alt="A seared steak and chop platter garnished with rosemary, tomato and onion"
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </Reveal>
            <Reveal delay={140} className="overflow-hidden rounded-2xl">
              <img
                src={images.lambChopsPlatter}
                alt="A platter of grilled lamb chops fanned out with a rosemary sprig at the centre"
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </Reveal>
            <Reveal delay={190} className="overflow-hidden rounded-2xl">
              <img
                src={images.sadzaGreensPlatter}
                alt="Meal served at Cultures Resort: sadza, cooked greens, brown rice and chips on a steel platter"
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </Reveal>
            <Reveal delay={240} className="overflow-hidden rounded-2xl">
              <img
                src={images.traditionalDrinkPouring}
                alt="Two staff members in branded caps preparing maheu and traditional snacks beside large clay pots and calabashes"
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </Reveal>
          </div>
          <Reveal delay={280}>
            <Link
              to="/menu"
              className="eyebrow mt-8 inline-block border-b border-primary pb-2 text-primary"
            >
              See the full menu →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* The Cultures Experience */}
      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="eyebrow rule-ochre text-primary">Beyond the table</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3rem)] leading-tight">
              The Cultures Experience
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              More than a restaurant — a garden, a gallery of African craft and a place built for
              spending the afternoon.
            </p>
          </Reveal>
          <div className="mt-12">
            <ExperienceGrid />
          </div>
        </div>
      </section>

      <section className="bg-clay py-16 text-bone lg:py-24">
        <div className="mx-auto max-w-3xl px-5 text-center lg:px-10">
          <Reveal>
            <blockquote className="font-display text-[clamp(1.6rem,4vw,2.6rem)] italic leading-tight">
              A meal here is meant to take the afternoon.
            </blockquote>
            <Link
              to="/experience"
              className="eyebrow mt-10 inline-block border border-bone/40 px-7 py-4"
            >
              See the experience
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
