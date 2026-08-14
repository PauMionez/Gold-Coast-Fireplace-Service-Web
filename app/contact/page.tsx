import type { Metadata } from "next";
import { business, emailHref, serviceAreas } from "@/lib/site";
import { PageHero, Section } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import {
  ClockIcon,
  FacebookIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get a no-obligation quote for chimney cleaning, fireplace installation or pizza oven cleaning on the Gold Coast. Call 0421 833 506, Mon–Fri 7am–5pm.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Feel free to contact us. We are happy to help you."
        intro="Tell us what your fireplace, chimney or pizza oven needs and we'll come back with a flat-rate quote — no obligation."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
          {/* Details */}
          <Reveal>
            <p className="eyebrow">Get in touch</p>
            <h2 className="mt-3 text-3xl leading-tight md:text-[2.2rem]">
              {business.name}
            </h2>
            <div className="rule-classic mt-5 max-w-[7rem]">
              <span className="text-[0.6rem] leading-none">◆</span>
            </div>

            <ul className="mt-8 space-y-4">
              <ContactRow
                icon={<PhoneIcon className="size-5" />}
                label="Call us"
                href={business.phoneHref}
                value={business.phone}
              />
              <ContactRow
                icon={<MailIcon className="size-5" />}
                label="Send us an email"
                href={emailHref}
                value={business.email}
              />
              <ContactRow
                icon={<ClockIcon className="size-5" />}
                label="Open hours"
                value={business.hours}
              />
              <ContactRow
                icon={<PinIcon className="size-5" />}
                label="Service area"
                value={`Mobile across ${serviceAreas.length} regions — Gold Coast, Hinterland, Tweed, Logan and the Scenic Rim`}
              />
              <ContactRow
                icon={<FacebookIcon className="size-5" />}
                label="Find us on Facebook"
                href={business.facebookUrl}
                external
                value={business.facebook}
              />
            </ul>

            <div className="mt-10 rounded-2xl bg-sand-100 p-7">
              <p className="font-display text-lg text-sea-900 italic">
                {business.promise}
              </p>
              <p className="mt-3 text-sm font-medium tracking-wide text-ember-500">
                {business.motto}
              </p>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal
            variant="pop"
            delay={120}
            className="rounded-2xl border border-sand-300/70 bg-white p-8 shadow-soft md:p-10"
          >
            <h2 className="text-2xl">Make an enquiry</h2>
            <p className="mt-3 text-ink-soft">
              We answer enquiries between {business.hours.toLowerCase()}.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  external = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  /** Opens in a new tab, for links that leave the site. */
  external?: boolean;
}) {
  return (
    <li className="flex gap-4 rounded-xl border border-sand-300/70 bg-white p-5 shadow-soft">
      <span className="mt-0.5 shrink-0 text-sea-500">{icon}</span>
      <span className="min-w-0">
        <span className="block text-[0.6875rem] font-semibold tracking-[0.16em] text-sea-500 uppercase">
          {label}
        </span>
        {href ? (
          <a
            href={href}
            {...(external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="mt-1 block font-medium break-all text-sea-900 transition-colors hover:text-ember-500"
          >
            {value}
          </a>
        ) : (
          <span className="mt-1 block text-ink-soft">{value}</span>
        )}
      </span>
    </li>
  );
}
