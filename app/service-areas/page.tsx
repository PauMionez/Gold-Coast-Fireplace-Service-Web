import type { Metadata } from "next";
import Link from "next/link";
import {
  business,
  galleryPhoto,
  regionHref,
  serviceAreas,
  suburbHref,
  totalSuburbs,
} from "@/lib/site";
import { Button, PageHero, Section, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { CountUp } from "@/components/count-up";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "Chimney cleaning and fireplace services across the Gold Coast, Hinterland, Tweed, Logan, Beenleigh and the Scenic Rim. Mobile service — we come to you.",
  alternates: { canonical: "/service-areas/" },
};

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Service areas"
        title="Where we work"
        intro="From the Sunshine Coast down to the Gold Coast — and most places in between."
        photo={galleryPhoto("/gallery/chimney-cap-replaced.jpg")}
      />

      {/* We come to you */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Covering South East Queensland</p>
            <h2 className="mt-3 text-3xl leading-tight md:text-[2.4rem]">
              We come to you
            </h2>
            <div className="rule-classic mt-5 max-w-[7rem]">
              <span className="text-[0.6rem] leading-none">◆</span>
            </div>
            <p className="mt-6 leading-relaxed text-ink-soft">
              We&rsquo;re based on the Gold Coast and we travel. In any given
              week that might mean a sweep in Burleigh, a flue cap up at
              Tamborine Mountain and an installation somewhere along the coast.
              Because we work to a regular run rather than a fixed shopfront,
              getting booked in usually doesn&rsquo;t mean waiting weeks — and
              you get the same equipment and the same tidy finish wherever you
              are.
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              The {totalSuburbs} areas below are the ones we visit most often.
              If your suburb isn&rsquo;t on the list it&rsquo;s still worth a
              call — we cover a good deal more ground than we can sensibly fit
              on one page.
            </p>
            <Button href="/contact" tone="ember" className="mt-8">
              Check Your Suburb
            </Button>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal
              variant="pop"
              className="rounded-2xl border border-sand-300/70 bg-white p-7 shadow-soft"
            >
              <p className="font-display text-4xl font-semibold text-ember-500">
                <CountUp value={serviceAreas.length} />
              </p>
              <p className="mt-2 text-sm text-ink-soft">Regions covered</p>
            </Reveal>
            <Reveal
              variant="pop"
              delay={110}
              className="rounded-2xl border border-sand-300/70 bg-white p-7 shadow-soft"
            >
              <p className="font-display text-4xl font-semibold text-ember-500">
                <CountUp value={totalSuburbs} />
              </p>
              <p className="mt-2 text-sm text-ink-soft">Suburbs and towns</p>
            </Reveal>
            <Reveal
              variant="pop"
              delay={220}
              className="rounded-2xl bg-sea-900 p-7 sm:col-span-2"
            >
              <p className="eyebrow eyebrow-light">Booking</p>
              <p className="mt-4 font-display text-xl leading-snug text-white">
                Call {business.phone} or send us a message
              </p>
              <p className="mt-3 text-sea-100">{business.hours}</p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Full list by region */}
      <Section className="bg-sand-100">
        <SectionHeading eyebrow="By region" title="Areas We Service" />

        <div className="mt-16 space-y-6">
          {serviceAreas.map((area, index) => (
            <Reveal
              as="section"
              key={area.region}
              delay={Math.min(index, 4) * 70}
              className="rounded-2xl border border-sand-300/70 bg-white p-7 shadow-soft transition-shadow duration-300 hover:shadow-lift md:p-9"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-sand-200 pb-5">
                <h3 className="text-2xl">
                  <Link
                    href={regionHref(area)}
                    className="transition-colors hover:text-ember-500"
                  >
                    {area.region}
                  </Link>
                </h3>
                <span className="text-[0.8125rem] font-semibold tracking-[0.14em] text-sea-500 uppercase">
                  {area.suburbs.length} areas
                </span>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-2 gap-y-2.5">
                {area.suburbs.map((suburb) => (
                  <li key={suburb}>
                    <Link
                      href={suburbHref(suburb)}
                      className="block rounded-full bg-sand-100 px-3.5 py-1.5 text-[0.8125rem] text-ink-soft transition-colors hover:bg-ember-50 hover:text-ember-600"
                    >
                      {suburb}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
