import type { Metadata } from "next";
import { PageHero, Section, SectionHeading, CheckList } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { ServiceIconGlyph } from "@/components/icons";
import { commonProblems, type ServiceIcon, galleryPhoto } from "@/lib/site";

export const metadata: Metadata = {
  title: "Chimney Cleaning & Sweeping",
  description:
    "Gold Coast chimney sweeping and flue cleaning. Creosote and debris cleared, repairs, safety checks and flue work — domestic and commercial.",
  alternates: { canonical: "/services/chimney-cleaning/" },
};

const beyondTheSweep: {
  id: string;
  icon: ServiceIcon;
  title: string;
  body: string;
  points: string[];
}[] = [
  {
    id: "repairs",
    icon: "wrench",
    title: "Repairs & Maintenance",
    body: "Most fireplace complaints aren't the appliance failing — they're a consumable part reaching the end of its life. Door rope seals harden and stop sealing, baffles and top plates warp after years of heat, secondary air tubes burn through, and air slides seize with ash and corrosion. Each one quietly makes the fire worse: harder to light, harder to control, more soot on the glass and more creosote up the flue. We carry the common parts, so most of these are sorted on the same visit.",
    points: [
      "Door and window rope seals replaced",
      "Warped baffles and top plates renewed",
      "Cracked or blackened door glass swapped out",
      "Seized air slides and burnt-out air tubes replaced",
      "Broken door handles and latches refitted",
    ],
  },
  {
    id: "safety-checks",
    icon: "shield",
    title: "Safety Checks",
    body: "A safety check is a full visual inspection of the appliance and the flue — the parts you can't see from the living room. We go over the firebox and its liners, the flue joins and the section passing through the roof, the flashing and cap above it, and the clearances around the appliance. The point is to find the cheap problem before it becomes the expensive one: a hairline crack, a loosening flue joint or a nest starting in the cowl is a small job now and a serious one after another winter.",
    points: [
      "Firebox, baffle and liner condition",
      "Flue joints, roof penetration and flashing",
      "Draw tested and blockages cleared",
      "Clearances to nearby combustible surfaces",
      "A plain-English rundown of anything we find",
    ],
  },
  {
    id: "flue-work",
    icon: "flue",
    title: "Flue Extensions & Top Caps",
    body: "If a fire is slow to catch, puffs smoke back into the room on a windy day, or never quite gets going, the cause is often the flue rather than the fire. A flue that's too short for the roofline — or that sits in the turbulence off a nearby roof, wall or tree — won't pull properly. Extending it lifts the outlet up into cleaner air. A top cap handles the other half of the job, keeping rain, leaves, embers, birds and possums out of what is otherwise an open pipe into your house.",
    points: [
      "Flue extensions to improve draw",
      "Top caps and cowls fitted or replaced",
      "Anti-downdraught cowls for windy, exposed sites",
      "Rain, debris and animal entry sealed off",
    ],
  },
];

export default function ChimneyCleaningPage() {
  return (
    <>
      <PageHero
        eyebrow="Chimney cleaning"
        title="Ensure your fireplace runs safely and efficiently"
        intro="Local and trusted, with the right tools and equipment for any chimney."
        photo={galleryPhoto("/gallery/cast-iron-insert-sweep.jpg")}
      />

      {/* Why regular cleaning matters */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            <p className="eyebrow">When was it last cleaned?</p>
            <h2 className="mt-3 text-3xl leading-tight md:text-[2.4rem]">
              Why regular cleaning matters
            </h2>
            <div className="rule-classic mt-5 max-w-[7rem]">
              <span className="text-[0.6rem] leading-none">◆</span>
            </div>
            <p className="mt-6 leading-relaxed text-ink-soft">
              It&rsquo;s important that your chimney is cleaned on a regular
              basis — not only to prolong the life of the appliance, but to keep
              it working safely.
            </p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Build-up of creosote from regular use, along with debris such as
              leaves, animal nests and branches, can result in a chimney fire. A
              regular clean prevents this and keeps your fireplace running
              efficiently. Chimney repairs are also far more expensive than a
              clean, so a routine sweep helps avoid costly work later.
            </p>
            <p className="mt-6 font-display text-lg text-sea-800 italic">
              Once a year is the general recommendation from fireplace
              manufacturers.
            </p>
          </Reveal>

          {/* What a sweep involves */}
          <Reveal
            variant="pop"
            delay={120}
            className="rounded-2xl border border-sand-300/70 bg-white p-8 shadow-soft md:p-10"
          >
            <h3 className="text-xl">What a sweep involves</h3>
            <div className="rule-classic mt-4 max-w-[4rem]">
              <span className="text-[0.5rem] leading-none">◆</span>
            </div>
            <ol className="mt-7 space-y-6">
              {[
                {
                  step: "Tarp and seal",
                  text: "We tarp off the area around your stove or fireplace and seal the firebox opening before anything else happens.",
                },
                {
                  step: "Vacuum and brush",
                  text: "An industrial soot vacuum runs the whole time while we brush the full length of the flue.",
                },
                {
                  step: "Check and report",
                  text: "Once finished, we let you know about any issues, missing parts, or repairs we'd recommend.",
                },
              ].map((item, index) => (
                <li key={item.step} className="flex gap-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-ember-200 bg-ember-50 font-display text-sm font-semibold text-ember-500">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-display font-semibold text-sea-900">
                      {item.step}
                    </p>
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-soft">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 border-t border-sand-200 pt-6 text-sm text-ink-soft">
              An average sweep takes around 45 minutes from arrival to finishing
              up, though this can vary with the condition of the fireplace and
              access to the flue.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Common problems */}
      <Section className="bg-sand-100">
        <SectionHeading
          eyebrow="Common problems"
          title="Log fire issues we resolve"
        />
        <ul className="mx-auto mt-14 grid max-w-4xl gap-x-10 gap-y-4 sm:grid-cols-2">
          {commonProblems.map((problem) => (
            <li
              key={problem}
              className="flex items-baseline gap-3 border-b border-sand-300/70 pb-4"
            >
              <span
                aria-hidden="true"
                className="size-2 shrink-0 translate-y-[-0.15rem] rotate-45 bg-ember-400"
              />
              <span className="text-ink-soft">{problem}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Beyond the sweep */}
      <Section>
        <SectionHeading
          eyebrow="Beyond the sweep"
          title="Repairs, safety checks and flue work"
          intro="A clean is often only half the job. These are the things we're most often called out for alongside it — and the ones that make the difference between a fire that works and one you fight with."
        />

        <div className="mt-16 space-y-8">
          {beyondTheSweep.map((block, index) => (
            <Reveal
              as="article"
              key={block.id}
              id={block.id}
              delay={Math.min(index, 3) * 90}
              className="scroll-mt-28 rounded-2xl border border-sand-300/70 bg-white p-8 shadow-soft transition-shadow duration-300 hover:shadow-lift md:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
                <div>
                  <div className="flex items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-sea-50 text-sea-600">
                      <ServiceIconGlyph name={block.icon} className="size-6" />
                    </span>
                    <h3 className="text-2xl">{block.title}</h3>
                  </div>
                  <p className="mt-6 leading-relaxed text-ink-soft">
                    {block.body}
                  </p>
                </div>
                <div className="rounded-xl bg-sand-100 p-7">
                  <p className="eyebrow">Included</p>
                  <CheckList className="mt-5" items={block.points} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
