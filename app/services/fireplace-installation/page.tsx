import type { Metadata } from "next";
import { galleryPhoto } from "@/lib/site";
import { PageHero, Section, SectionHeading, CheckList } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { ServiceIconGlyph } from "@/components/icons";

export const metadata: Metadata = {
  title: "Fireplace & Wood Heater Installation",
  description:
    "Fireplace and wood heater installation on the Gold Coast. Supply and install or install-only, sized and fitted correctly the first time.",
  alternates: { canonical: "/services/fireplace-installation/" },
};

export default function FireplaceInstallationPage() {
  return (
    <>
      <PageHero
        eyebrow="Fireplace installation"
        title="A wide range of options for your fireplace installation needs"
        intro="Whether you're building new or renovating, we'll make sure your fireplace works well from day one."
        photo={galleryPhoto("/gallery/sauna-heater-flue.jpg")}
      />

      {/* Every property is different */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Every property is different</p>
            <h2 className="mt-3 text-3xl leading-tight md:text-[2.4rem]">
              Customised to suit your budget and needs
            </h2>
            <div className="rule-classic mt-5 max-w-[7rem]">
              <span className="text-[0.6rem] leading-none">◆</span>
            </div>
            <p className="mt-6 leading-relaxed text-ink-soft">
              No two clients are the same — our services are tailored to suit
              your budget and individual requirements, so you get the right
              fireplace for your property. Installed correctly the first time,
              you won&rsquo;t need to worry about performance issues or costly
              repairs down the track.
            </p>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal
              variant="pop"
              className="rounded-2xl border border-sand-300/70 bg-white p-7 shadow-soft"
            >
              <h3 className="text-lg leading-snug">
                Supply and installation, or installation only
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                Need advice on the right fireplace for your property?
                We&rsquo;ll talk through your needs, requirements and budget,
                then arrange the purchase and installation. Already bought a
                fireplace? We can handle the installation alone.
              </p>
            </Reveal>
            <Reveal
              variant="pop"
              delay={110}
              className="rounded-2xl border border-sand-300/70 bg-white p-7 shadow-soft"
            >
              <h3 className="text-lg leading-snug">
                The best fit for your property
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                We&rsquo;re not tied to any particular fireplace brand, so our
                recommendations are unbiased — based only on your needs,
                requirements and price range.
              </p>
            </Reveal>
            <Reveal
              variant="pop"
              delay={220}
              className="rounded-2xl bg-sea-900 p-7 sm:col-span-2"
            >
              <p className="eyebrow eyebrow-light">Coastal conditions</p>
              <p className="mt-4 leading-relaxed text-sea-100">
                Salt air is hard on flues, cowls and fixings. On beachside
                properties we talk through the finishes and materials that hold
                up near the water, so the install still looks and works right in
                a few years&rsquo; time.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Dampers and mesh */}
      <Section className="bg-sand-100" id="dampers">
        <SectionHeading
          eyebrow="While we're there"
          title="Dampers, mesh and keeping the flue sealed"
          intro="Worth sorting at the same time as an installation, while the flue is already open and we're already on the roof."
        />

        <Reveal
          as="article"
          className="mt-14 scroll-mt-28 rounded-2xl border border-sand-300/70 bg-white p-8 shadow-soft md:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
            <div>
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-sea-50 text-sea-600">
                  <ServiceIconGlyph name="mesh" className="size-6" />
                </span>
                <h3 className="text-2xl">Chimney Dampers &amp; Mesh</h3>
              </div>
              <p className="mt-6 leading-relaxed text-ink-soft">
                An open flue works in both directions. Out of season it&rsquo;s
                a draught pulling heated or cooled air straight out of the room,
                and it&rsquo;s an open invitation to nesting birds and possums —
                one of the most common callouts we get, and easily the messiest.
                A damper gives you a plate you can close when the fire
                isn&rsquo;t in use. Mesh at the outlet stops anything moving in.
                Both are quick to fit, and both are cheaper than clearing out a
                nest and repairing what got in.
              </p>
            </div>
            <div className="rounded-xl bg-sand-100 p-7">
              <p className="eyebrow">Included</p>
              <CheckList
                className="mt-5"
                items={[
                  "Dampers fitted to control heat loss and draughts",
                  "Possum and bird mesh installed at the flue outlet",
                  "Existing nests and debris cleared before sealing",
                  "Sized to suit your flue and appliance",
                ]}
              />
            </div>
          </div>
        </Reveal>
      </Section>

      <CtaBand />
    </>
  );
}
