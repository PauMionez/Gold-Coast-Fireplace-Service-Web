import type { Metadata } from "next";
import { business, galleryPhoto } from "@/lib/site";
import { PageHero, Section, CheckList } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { CountUp } from "@/components/count-up";

export const metadata: Metadata = {
  title: "About Our Chimney Sweeps",
  description:
    "Over 20 years servicing fireplaces and chimneys on the Gold Coast. Punctual, efficient and perfectly clean — every time.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Read more about us and our chimney work"
        intro="Punctual, efficient, and perfectly clean — every time."
        photo={galleryPhoto("/gallery/heritage-tiled-fireplace.jpg")}
      />

      {/* Our story */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-3 text-3xl leading-tight md:text-[2.4rem]">
              {business.name} is more than a chimney cleaning company
            </h2>
            <div className="rule-classic mt-5 max-w-[7rem]">
              <span className="text-[0.6rem] leading-none">◆</span>
            </div>
            <p className="mt-6 leading-relaxed text-ink-soft">
              We&rsquo;re specialists in anything to do with fireplaces — from
              design and installation through to sourcing parts for your
              existing setup. Our team ensures you receive a professional
              service with a smile, guaranteed.
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              We&rsquo;ve been in business for over {business.yearsExperience}{" "}
              years, and we&rsquo;re well known locally for providing
              great-value chimney services that both residential and commercial
              property owners can rely on.
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Alongside wood fires and heaters, we look after wood-fired pizza
              ovens for homes, restaurants, hotels, pubs and function venues
              right across the Coast.
            </p>
          </Reveal>

          <div className="grid content-start gap-5 sm:grid-cols-2">
            <Reveal
              variant="pop"
              className="rounded-2xl border border-sand-300/70 bg-white p-7 shadow-soft"
            >
              <p className="font-display text-4xl font-semibold text-ember-500">
                <CountUp value={business.yearsExperience} suffix="+" />
              </p>
              <p className="mt-2 text-sm text-ink-soft">Years of experience</p>
            </Reveal>
            <Reveal
              variant="pop"
              delay={110}
              className="rounded-2xl border border-sand-300/70 bg-white p-7 shadow-soft"
            >
              <p className="font-display text-4xl font-semibold text-ember-500">
                <CountUp value={business.jobsCompleted} suffix="+" />
              </p>
              <p className="mt-2 text-sm text-ink-soft">
                Chimney &amp; fireplace jobs
              </p>
            </Reveal>
            <Reveal
              variant="pop"
              delay={220}
              className="rounded-2xl bg-sea-900 p-7 sm:col-span-2"
            >
              <p className="eyebrow eyebrow-light">Our mission</p>
              <p className="mt-4 font-display text-xl leading-snug text-white">
                We strive to be the best that we can be, maintaining the highest
                level of quality in every job we take on.
              </p>
              <p className="mt-5 text-sm font-medium tracking-wide text-ember-200">
                {business.motto}
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* A few more words */}
      <Section className="bg-sand-100">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">A few more words</p>
            <h2 className="mt-3 text-3xl leading-tight md:text-[2.4rem]">
              No chimney too tall, too dirty, or too bent
            </h2>
            <div className="rule-classic mt-5 max-w-[7rem]">
              <span className="text-[0.6rem] leading-none">◆</span>
            </div>
            <p className="mt-6 leading-relaxed text-ink-soft">
              As masters of our trade we have an extensive knowledge base to
              overcome any problems you&rsquo;re experiencing with your log
              fire. We pride ourselves on attention to detail and cleanliness,
              along with a professional, punctual and polite service.
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Our technicians are professionally attired and use modern
              techniques and equipment. We guarantee a clean, efficient,
              professional service, and arrival at the appointed time.
            </p>
          </Reveal>

          <Reveal
            variant="pop"
            delay={120}
            className="rounded-2xl border border-sand-300/70 bg-white p-8 shadow-soft md:p-10"
          >
            <h3 className="text-xl">What you can expect</h3>
            <div className="rule-classic mt-4 max-w-[4rem]">
              <span className="text-[0.5rem] leading-none">◆</span>
            </div>
            <CheckList
              className="mt-6"
              items={[
                "A flat-rate quote before we start, with no surprises later",
                "Drop sheets down and the firebox sealed before any brushing",
                "An industrial soot vacuum running the whole time we work",
                "A plain-English rundown of anything we find, and what it will cost",
                "Common replacement parts on the van, so most repairs are same-visit",
                "Arrival inside the agreed window — every time",
              ]}
            />
          </Reveal>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
