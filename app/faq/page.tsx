import type { Metadata } from "next";
import { business, emailHref, faqs } from "@/lib/site";
import { PageHero, Section } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { FaqAccordion } from "@/components/faq-accordion";
import { MailIcon, PhoneIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Chimney Sweep FAQ",
  description:
    "Answers to the questions we get asked most: what a chimney sweep involves, how long it takes, how often to clean, and whether you need to be home.",
  alternates: { canonical: "/faq/" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="F.A.Q."
        title="Frequently Asked Questions"
        intro="The things people ask us most before booking a sweep."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
          <Reveal>
            <FaqAccordion items={faqs} />
          </Reveal>

          {/* Still have a question? */}
          <Reveal
            as="aside"
            variant="pop"
            delay={120}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <div className="rounded-2xl bg-sea-900 p-8">
              <p className="eyebrow eyebrow-light">Still not sure?</p>
              <h2 className="mt-4 text-2xl text-white">
                Ask us — no obligation
              </h2>
              <p className="mt-4 leading-relaxed text-sea-100">
                Describe what your fireplace is doing and we&rsquo;ll tell you
                what&rsquo;s likely causing it and what it takes to fix.
              </p>
              <div className="mt-7 space-y-3">
                <a
                  href={business.phoneHref}
                  className="flex items-center gap-3 rounded-xl bg-white/10 px-5 py-4 transition-colors hover:bg-white/15"
                >
                  <PhoneIcon className="size-5 shrink-0 text-sea-300" />
                  <span>
                    <span className="block text-[0.6875rem] font-semibold tracking-[0.16em] text-sea-300 uppercase">
                      Call us
                    </span>
                    <span className="font-medium text-white">
                      {business.phone}
                    </span>
                  </span>
                </a>
                <a
                  href={emailHref}
                  className="flex items-center gap-3 rounded-xl bg-white/10 px-5 py-4 transition-colors hover:bg-white/15"
                >
                  <MailIcon className="size-5 shrink-0 text-sea-300" />
                  <span className="min-w-0">
                    <span className="block text-[0.6875rem] font-semibold tracking-[0.16em] text-sea-300 uppercase">
                      Send us an email
                    </span>
                    <span className="block font-medium break-all text-white">
                      {business.email}
                    </span>
                  </span>
                </a>
              </div>
              <p className="mt-6 text-sm text-sea-300">{business.hours}</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
