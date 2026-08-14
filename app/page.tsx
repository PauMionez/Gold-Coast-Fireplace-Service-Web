import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  business,
  emailHref,
  gallery,
  galleryPhoto,
  heroBlurDataURL,
  serviceAreas,
  services,
  testimonials,
  whyChooseUs,
} from "@/lib/site";
import { Button, Section, SectionHeading, Wave } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { CountUp } from "@/components/count-up";
import {
  CheckIcon,
  ClockIcon,
  FacebookIcon,
  MailIcon,
  PhoneIcon,
  ServiceIconGlyph,
} from "@/components/icons";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <WhatWeDo />
      <ServicesGrid />
      <RegionBand />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <CtaBand />
    </>
  );
}

/* -------------------------------------------------------------------- Hero */

/**
 * Fireplace shot used behind the home page hero. The full frame is used rather
 * than one half of the before/after: the seam is invisible under the wash, and
 * the full 1920px frame stays sharp where a 960px half would be upscaled.
 */
const heroBackground = galleryPhoto("/gallery/heritage-tiled-fireplace.jpg");

function Hero() {
  return (
    <section className="relative overflow-hidden bg-sea-900">
      {/*
        Fireplace background, in the same shape as the Brisbane hero: a
        full-bleed cover photo under a left-weighted wash, so the copy sits on
        the darkest part of the frame and the fireplace reads on the right.
      */}
      <Image
        src={heroBackground.src}
        alt=""
        aria-hidden="true"
        fill
        preload
        sizes="100vw"
        quality={50}
        placeholder="blur"
        blurDataURL={heroBackground.blurDataURL}
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-sea-900/95 via-sea-900/85 to-sea-900/70"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-sea-900/80 via-transparent to-sea-900/50"
      />
      {/* Warm ember glow, kept from the previous hero for a little depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10rem] h-[34rem] w-[34rem] rounded-full bg-ember-400/20 blur-3xl"
      />

      <div className="shell relative grid items-center gap-14 pt-16 pb-28 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-20 lg:pt-24 lg:pb-36">
        <div className="hero-in">
          <p className="eyebrow eyebrow-light">
            Gold Coast • Tweed • Hinterland
          </p>
          <h1 className="mt-5 text-[2.75rem] leading-[1.05] text-white md:text-6xl">
            Gold Coast
            <br />
            Fireplace Services
          </h1>
          <p className="mt-4 font-display text-xl text-ember-200 italic md:text-2xl">
            {business.tagline}
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-sea-100">
            Chimney Cleaning, Repairs &amp; Fireplace Installations — proudly
            serving homes and businesses across the Gold Coast and the
            surrounding suburbs.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/contact" tone="ember">
              Get a Quote
            </Button>
            <Button href={business.phoneHref} tone="outline-light">
              <PhoneIcon className="size-4" />
              Call: {business.phone}
            </Button>
          </div>

          {/* Need a service? — the contact block from the original site */}
          <div className="mt-11 max-w-md rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md">
            <p className="eyebrow eyebrow-light">Need a service?</p>
            <ul className="mt-4 space-y-3 text-[0.9375rem]">
              <li className="flex gap-3">
                <PhoneIcon className="mt-0.5 size-4.5 shrink-0 text-sea-300" />
                <a
                  href={business.phoneHref}
                  className="font-medium text-white hover:text-ember-200"
                >
                  Call: {business.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <MailIcon className="mt-0.5 size-4.5 shrink-0 text-sea-300" />
                <a
                  href={emailHref}
                  className="font-medium break-all text-white hover:text-ember-200"
                >
                  {business.email}
                </a>
              </li>
              <li className="flex gap-3">
                <FacebookIcon className="mt-0.5 size-4.5 shrink-0 text-sea-300" />
                <span className="text-sea-100">
                  Find us on FB:{" "}
                  <a
                    href={business.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-white underline decoration-sea-400 underline-offset-4 hover:text-ember-200"
                  >
                    {business.facebook}
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <ClockIcon className="mt-0.5 size-4.5 shrink-0 text-sea-300" />
                <span className="text-sea-100">{business.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/*
          Full photo, uncropped — the image sets its own height rather than
          being forced into a fixed ratio.
        */}
        <div className="anim-float relative">
          <Image
            src="/hero-chimney-sweep.jpg"
            alt="Gold Coast Fireplace Services technician on a roof, sweeping a flue with rods"
            width={2048}
            height={1271}
            /*
             * Eager, not preloaded — the background behind it is the LCP
             * element and already takes the single preload slot.
             */
            loading="eager"
            sizes="(min-width: 1024px) 45vw, 100vw"
            placeholder="blur"
            blurDataURL={heroBlurDataURL}
            className="h-auto w-full rounded-3xl border border-white/60 shadow-[0_24px_48px_rgba(15,44,56,0.18)]"
          />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 text-sand-50">
        <Wave />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Trust strip */

function TrustStrip() {
  const points = ["Chimney expert", "Affordable pricing", "Local and trusted"];
  return (
    <div className="border-y border-sand-200 bg-sand-50">
      <div className="shell flex flex-col divide-y divide-sand-200 sm:flex-row sm:divide-x sm:divide-y-0">
        {points.map((point) => (
          <p
            key={point}
            className="flex flex-1 items-center justify-center gap-2.5 py-5 text-[0.8125rem] font-semibold tracking-[0.14em] text-sea-800 uppercase"
          >
            <CheckIcon className="size-4 text-ember-500" />
            {point}
          </p>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- What we do */

function WhatWeDo() {
  return (
    <Section>
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="eyebrow">What we do</p>
          <h2 className="mt-3 text-3xl leading-tight md:text-[2.6rem]">
            Cleaning, Repairs &amp; Installations
          </h2>
          <div className="rule-classic mt-5 max-w-[7rem]">
            <span className="text-[0.6rem] leading-none">◆</span>
          </div>
          <p className="mt-6 leading-relaxed text-ink-soft">
            Looking for a reliable chimney sweep or fireplace installer in the
            Gold Coast area? {business.name} has built a reputation for
            completing chimney services to a consistently high standard, for
            both residential and commercial customers.
          </p>
          <p className="mt-4 leading-relaxed text-ink-soft">
            With over {business.yearsExperience} years of combined experience,
            we&rsquo;ve developed the knowledge to handle any fireplace or
            chimney, no matter the age or condition.
          </p>
          <p className="mt-6 font-display text-lg text-sea-800 italic">
            {business.promise}
          </p>
          <Button href="/about" tone="outline" className="mt-8">
            More About Us
          </Button>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          <Reveal variant="pop" delay={0}>
            <StatCard
              value={<CountUp value={business.yearsExperience} suffix="+" />}
              label="Years of experience"
            />
          </Reveal>
          <Reveal variant="pop" delay={90}>
            <StatCard
              value={<CountUp value={business.jobsCompleted} suffix="+" />}
              label="Chimney & fireplace jobs"
            />
          </Reveal>
          <Reveal variant="pop" delay={180}>
            <StatCard
              value={<CountUp value={serviceAreas.length} />}
              label="Regions serviced"
            />
          </Reveal>
          <Reveal variant="pop" delay={270}>
            <StatCard value="7am–5pm" label="Weekdays, on time" />
          </Reveal>
          <Reveal variant="pop" delay={360} className="sm:col-span-2">
            <div className="rounded-2xl bg-sea-900 p-7">
              <p className="eyebrow eyebrow-light">Our mission</p>
              <p className="mt-4 font-display text-xl leading-snug text-white">
                We strive to be the best that we can be, maintaining the highest
                level of quality in every job we take on.
              </p>
              <p className="mt-5 text-sm font-medium tracking-wide text-ember-200">
                {business.motto}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function StatCard({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div className="h-full rounded-2xl border border-sand-300/70 bg-white p-7 shadow-soft transition-shadow duration-300 hover:shadow-lift">
      <p className="font-display text-4xl font-semibold text-ember-500">
        {value}
      </p>
      <p className="mt-2 text-sm text-ink-soft">{label}</p>
    </div>
  );
}

/* ----------------------------------------------------------- Services grid */

function ServicesGrid() {
  return (
    <Section className="bg-sand-100">
      <SectionHeading
        eyebrow="Our services"
        title="Chimney & Fireplace Services on the Gold Coast"
        intro="Domestic and commercial work across South-East Queensland and northern New South Wales."
      />

      <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => {
          const card = (
            <>
              <span className="grid size-12 place-items-center rounded-xl bg-sea-50 text-sea-600 transition-[background-color,color,transform] duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-ember-50 group-hover:text-ember-500 motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100">
                <ServiceIconGlyph name={service.icon} className="size-6" />
              </span>
              <h3 className="mt-5 text-lg leading-snug">{service.title}</h3>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                {service.description}
              </p>
              {service.href ? (
                <span className="mt-4 inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-ember-500">
                  Learn more
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </span>
              ) : null}
            </>
          );

          return (
            <Reveal
              as="li"
              key={service.title}
              variant="pop"
              delay={Math.min(index, 4) * 80}
              className="h-full"
            >
              {service.href ? (
                <Link
                  href={service.href}
                  className="group flex h-full flex-col rounded-2xl border border-sand-300/70 bg-white p-7 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-ember-200 hover:shadow-lift motion-reduce:hover:translate-y-0"
                >
                  {card}
                </Link>
              ) : (
                <div className="group flex h-full flex-col rounded-2xl border border-sand-300/70 bg-white p-7 shadow-soft transition-shadow duration-300 hover:shadow-lift">
                  {card}
                </div>
              )}
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}

/* ------------------------------------------------------------- Region band */

function RegionBand() {
  return (
    <section className="relative overflow-hidden bg-sea-900">
      <div className="text-sand-100">
        <Wave flip />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-8 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-sea-400/20 blur-3xl"
      />
      <div className="shell relative py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center lg:gap-20">
          <div>
            <p className="eyebrow eyebrow-light">We come to you</p>
            <h2 className="mt-3 text-3xl leading-tight text-white md:text-[2.4rem]">
              From Coolangatta to Beenleigh — and most places in between
            </h2>
            <p className="mt-6 leading-relaxed text-sea-100">
              We&rsquo;re based on the Gold Coast and we travel. In any given
              week that might mean a sweep in Burleigh, a flue cap up at
              Tamborine Mountain and an installation across the border in Tweed.
            </p>
            <Button href="/service-areas" tone="outline-light" className="mt-8">
              See All Service Areas
            </Button>
          </div>

          <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {serviceAreas.map((area) => (
              <li
                key={area.region}
                className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3"
              >
                <span className="font-display text-[1.0625rem] text-white">
                  {area.region}
                </span>
                <span className="shrink-0 text-[0.8125rem] text-sea-300">
                  {area.suburbs.length} suburbs
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="text-sand-50">
        <Wave />
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- Why choose us */

function WhyChooseUs() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Why choose us"
        title="A Service You Can Rely On"
      />
      <div className="mt-16 grid gap-8 md:grid-cols-3 md:gap-10">
        {whyChooseUs.map((item, index) => (
          <Reveal
            key={item.title}
            delay={index * 130}
            className="group text-center"
          >
            <span className="mx-auto grid size-14 place-items-center rounded-full border border-ember-200 bg-ember-50 font-display text-lg font-semibold text-ember-500 transition-transform duration-300 group-hover:scale-110 motion-reduce:group-hover:scale-100">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-6 text-xl">{item.title}</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">
              {item.description}
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ----------------------------------------------------------------- Gallery */

function Gallery() {
  return (
    <Section className="bg-sand-100">
      <SectionHeading
        eyebrow="Our work"
        title="A Look at Recent Jobs"
        intro="Before and after from sweeps, repairs and installations around the Coast."
      />
      {/*
        Two columns at most. These are side-by-side before/after composites, so
        they need width to stay readable — a four-up grid shrank each half to
        the point the comparison was lost.
      */}
      <ul className="mt-16 grid gap-6 md:grid-cols-2">
        {gallery.map((item, index) => (
          <Reveal
            as="li"
            key={item.src}
            variant="pop"
            delay={Math.min(index, 4) * 80}
          >
            {/*
              The hover scale lives on this inner card, not the Reveal wrapper —
              the reveal transition owns the wrapper's transform and would win
              on specificity.
            */}
            <div className="photo-card group h-full overflow-hidden rounded-2xl border border-sand-300/70 bg-white shadow-soft hover:shadow-lift">
              {/*
              `object-contain` guarantees the whole frame is visible whatever
              ratio a future photo arrives in. The container matches the current
              photos' 16:9, so today there is nothing to letterbox.

              `placeholder="blur"` fades each photo up from the 20px inline
              preview in lib/site.ts instead of popping in once decoded.
            */}
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 768px) 45vw, 100vw"
                placeholder="blur"
                blurDataURL={item.blurDataURL}
                style={
                  {
                    "--unveil-delay": `${Math.min(index, 4) * 80 + 120}ms`,
                  } as React.CSSProperties
                }
                className="photo-unveil aspect-video w-full bg-sand-100 object-contain"
              />
              <p className="border-t border-sand-200 px-5 py-4 font-display text-[0.9375rem] leading-snug font-semibold text-sea-900 transition-colors duration-300 group-hover:text-ember-500">
                {item.caption}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

/* ------------------------------------------------------------ Testimonials */

function Testimonials() {
  return (
    <Section>
      <SectionHeading eyebrow="Testimonials" title="What Our Customers Say" />
      <ul className="mt-16 grid gap-6 md:grid-cols-3">
        {testimonials.map((item, index) => (
          <Reveal as="li" key={item.author} delay={index * 130}>
            {/*
              Hover motion sits on this inner card, not the Reveal wrapper —
              the reveal transition owns the wrapper's transform and would
              win the specificity contest against a hover utility.
            */}
            <div className="group relative h-full rounded-2xl border border-sand-300/70 bg-white p-8 pt-12 shadow-soft transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift motion-reduce:hover:translate-y-0">
              <span
                aria-hidden="true"
                className="absolute top-5 left-8 font-display text-6xl leading-none text-ember-200 transition-colors duration-300 group-hover:text-ember-300"
              >
                &ldquo;
              </span>
              <blockquote className="relative leading-relaxed text-ink-soft">
                {item.quote}
              </blockquote>
              <div className="rule-classic mt-6 max-w-[4rem]">
                <span className="text-[0.5rem] leading-none">◆</span>
              </div>
              <p className="mt-4 text-sm font-semibold tracking-[0.14em] text-sea-800 uppercase">
                {item.author}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
