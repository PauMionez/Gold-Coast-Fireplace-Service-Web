import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  areaCopy,
  areaMapDirectionsHref,
  areaMapEmbedSrc,
  areaMapQuery,
  areaPages,
  business,
  commonProblems,
  defaultOgImage,
  fillArea,
  findAreaPage,
  services,
  suburbHref,
  type AreaPage,
} from "@/lib/site";
import { findSuburbCopy } from "@/lib/suburb-descriptions";
import { areaJsonLd } from "@/lib/structured-data";
import { Button, Section, SectionHeading, Wave } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { Reveal } from "@/components/reveal";
import { JsonLd } from "@/components/json-ld";
import { PhoneIcon, PinIcon, ServiceIconGlyph } from "@/components/icons";

/** Pre-render a page for every region and every suburb. */
export function generateStaticParams() {
  return areaPages.map((page) => ({ slug: page.slug }));
}

/**
 * Title and description for an area page. Shared by `generateMetadata` (the
 * <title>/<meta> tags) and the JSON-LD block rendered in the page body, so the
 * two can never drift apart and describe the page differently.
 */
function areaSeo(page: AreaPage) {
  const isRegion = page.kind === "region";
  const bespoke = isRegion ? undefined : findSuburbCopy(page.name);

  // A suburb with its own copy uses its own heading and first paragraph, so the
  // search result matches what the page actually says.
  const title =
    bespoke?.heading ??
    (isRegion
      ? `Chimney Cleaning in ${page.name}`
      : `Chimney Service in ${page.name}`);

  const description = bespoke
    ? bespoke.intro[0].slice(0, 155)
    : isRegion
      ? `Professional chimney cleaning, repairs and fireplace installation across ${page.name}. Flat-rate pricing, ${business.hours}.`
      : `Chimney sweeping, repairs, safety checks and fireplace installation in ${page.name}, ${page.area.state}. Call ${business.phone} for a no-obligation quote.`;

  return { title, description, bespoke };
}

export async function generateMetadata({
  params,
}: PageProps<"/service-areas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = findAreaPage(slug);
  if (!page) return {};

  const { title, description } = areaSeo(page);

  return {
    title,
    description,
    alternates: { canonical: `/service-areas/${page.slug}/` },
    // A page-level `openGraph`/`twitter` object replaces the layout's whole
    // object rather than merging into it, so the shared image is spread back
    // in here — otherwise every one of these 200-odd pages would share the
    // homepage's OG title but silently lose its image.
    openGraph: { title, description, images: [defaultOgImage] },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [defaultOgImage.url],
    },
  };
}

export default async function AreaPage({
  params,
}: PageProps<"/service-areas/[slug]">) {
  const { slug } = await params;
  const page = findAreaPage(slug);
  if (!page) notFound();

  const isRegion = page.kind === "region";

  /*
   * Suburbs listed in suburb-descriptions.ts get their own heading and their
   * own paragraphs. Everything else falls back to the region template, which
   * is why most of the 200-odd pages still read the same — that is intended,
   * and the file is meant to grow.
   */
  const { description, bespoke } = areaSeo(page);
  const paragraphs = bespoke
    ? bespoke.intro
    : [
        isRegion
          ? fillArea(areaCopy.regionIntro, page.name)
          : areaCopy.suburbIntro,
      ];

  return (
    <>
      <JsonLd
        data={areaJsonLd({
          page,
          description,
          path: `/service-areas/${page.slug}/`,
        })}
      />
      <AreaHero page={page} heading={bespoke?.heading} />

      {/* A local sweep, without the wait */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Servicing {page.name}</p>
            <h2 className="mt-3 text-3xl leading-tight md:text-[2.4rem]">
              {areaCopy.heading[0]}
              <br />
              {areaCopy.heading[1]}
            </h2>
            <div className="rule-classic mt-5 max-w-[7rem]">
              <span className="text-[0.6rem] leading-none">◆</span>
            </div>
            {paragraphs.map((text, index) => (
              <p
                key={index}
                className={`leading-relaxed text-ink-soft ${index === 0 ? "mt-6" : "mt-4"}`}
              >
                {text}
              </p>
            ))}
            <p className="mt-4 leading-relaxed text-ink-soft">
              {areaCopy.experience}
            </p>
            <Button href={business.phoneHref} tone="ember" className="mt-8">
              <PhoneIcon className="size-4" />
              {business.phone}
            </Button>
          </Reveal>

          <div className="grid content-start gap-5">
            <Reveal
              variant="pop"
              delay={120}
              className="rounded-2xl bg-sea-900 p-7"
            >
              <p className="eyebrow eyebrow-light">Booking</p>
              <p className="mt-4 font-display text-xl leading-snug text-white">
                {business.promise}
              </p>
              <p className="mt-3 text-sea-100">{business.hours}</p>
              <p className="mt-5 text-sm font-medium tracking-wide text-ember-200">
                {business.motto}
              </p>
            </Reveal>
            <Reveal
              variant="pop"
              delay={220}
              className="rounded-2xl border border-sand-300/70 bg-white p-7 shadow-soft"
            >
              <p className="eyebrow">Getting there</p>
              <p className="mt-4 font-display text-xl text-sea-900">
                {isRegion
                  ? `${page.name}, ${page.area.stateLong}`
                  : `${page.name}, ${page.area.region}`}
              </p>
              <Link
                href="/service-areas"
                className="group mt-4 inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-ember-500"
              >
                See all service areas
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-3.5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                  aria-hidden="true"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
            </Reveal>
          </div>
        </div>
      </Section>

      <LocationMap page={page} isRegion={isRegion} />

      {/* Our services in {area} */}
      <Section>
        <SectionHeading
          eyebrow="What we do"
          title={`Our services in ${page.name}`}
        />
        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal
              as="li"
              key={service.title}
              variant="pop"
              delay={Math.min(index, 4) * 80}
              className="h-full"
            >
              <Link
                href={service.href ?? "/contact"}
                className="group flex h-full flex-col rounded-2xl border border-sand-300/70 bg-white p-7 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-ember-200 hover:shadow-lift motion-reduce:hover:translate-y-0"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-sea-50 text-sea-600 transition-[background-color,color,transform] duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-ember-50 group-hover:text-ember-500 motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100">
                  <ServiceIconGlyph name={service.icon} className="size-6" />
                </span>
                <h3 className="mt-5 text-lg leading-snug">{service.title}</h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {service.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Faults we fix around {area} */}
      <Section className="bg-sand-100">
        <SectionHeading
          eyebrow="Common problems"
          title={`Faults we fix around ${page.name}`}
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

      {/* Region pages list their suburbs; suburb pages list their neighbours */}
      {isRegion ? (
        <Section>
          <SectionHeading
            eyebrow="Suburbs we cover"
            title={`${page.area.suburbs.length} suburbs across ${page.name}`}
            intro={fillArea(areaCopy.suburbList, page.name)}
          />
          <p className="mx-auto mt-12 max-w-4xl text-center leading-loose">
            {page.area.suburbs.map((suburb, index) => (
              <span key={suburb}>
                <Link
                  href={suburbHref(suburb)}
                  className="text-sea-700 underline decoration-sand-400 underline-offset-4 transition-colors hover:text-ember-500"
                >
                  {suburb}
                </Link>
                {index < page.area.suburbs.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>
        </Section>
      ) : (
        <NearbySuburbs page={page} />
      )}

      <CtaBand />
    </>
  );
}

/* ------------------------------------------------------------- Location */

/**
 * Embedded map for the area, plus a "Get directions" link. Uses Google Maps'
 * public embed URL (no API key needed) rather than the Maps JS/Embed API.
 */
function LocationMap({
  page,
  isRegion,
}: {
  page: AreaPage;
  isRegion: boolean;
}) {
  return (
    <Section className="bg-sand-100">
      <SectionHeading
        eyebrow="Find us"
        title={`Where we work in ${page.name}`}
        intro="Mobile service — no shopfront to visit. We come to you."
      />
      <div className="mt-14 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Reveal className="overflow-hidden rounded-2xl border border-sand-300/70 shadow-soft">
          <iframe
            src={areaMapEmbedSrc(page)}
            title={`Map showing ${areaMapQuery(page)}`}
            className="h-80 w-full lg:h-full lg:min-h-[22rem]"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>

        <Reveal
          variant="pop"
          delay={120}
          className="flex h-full flex-col justify-between gap-6 rounded-2xl bg-sea-900 p-7"
        >
          <div>
            <p className="eyebrow eyebrow-light">Location</p>
            <p className="mt-4 flex items-start gap-2.5 font-display text-xl leading-snug text-white">
              <PinIcon className="mt-1 size-5 shrink-0 text-ember-300" />
              {isRegion
                ? `${page.name}, ${page.area.stateLong}`
                : `${page.name}, ${page.area.region}`}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Button
              href={areaMapDirectionsHref(page)}
              target="_blank"
              rel="noopener noreferrer"
              tone="outline-light"
              className="justify-center"
            >
              Get Directions
            </Button>
            <Button
              href={business.phoneHref}
              tone="ember"
              className="justify-center"
            >
              <PhoneIcon className="size-4" />
              {business.phone}
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ Hero */

function AreaHero({
  page,
  heading,
}: {
  page: AreaPage;
  /** Bespoke H1 from suburb-descriptions.ts, when the suburb has one. */
  heading?: string;
}) {
  const isRegion = page.kind === "region";
  return (
    <header className="relative overflow-hidden bg-sea-900">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6rem] h-80 w-80 rounded-full bg-ember-400/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-8rem] h-72 w-72 rounded-full bg-sea-400/25 blur-3xl"
      />
      <div className="shell relative pt-20 pb-24 md:pt-28 md:pb-32">
        <nav aria-label="Breadcrumb" className="mb-7">
          <ol className="flex flex-wrap items-center gap-2 text-[0.8125rem] text-sea-300">
            <li>
              <Link href="/service-areas" className="hover:text-white">
                Service Areas
              </Link>
            </li>
            {!isRegion ? (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    href={`/service-areas/${page.area.slug}`}
                    className="hover:text-white"
                  >
                    {page.area.region}
                  </Link>
                </li>
              </>
            ) : null}
            <li aria-hidden="true">/</li>
            <li className="text-white">{page.name}</li>
          </ol>
        </nav>

        <div className="hero-in">
          <p className="eyebrow eyebrow-light">{page.name}</p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.1] text-white md:text-[3.25rem]">
            {heading ??
              (isRegion
                ? `Professional Chimney Cleaning in ${page.name}`
                : `Chimney Service in ${page.name}, ${page.area.state}`)}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sea-100">
            Sweeping, repairs and installations for {page.name} homes and
            businesses.
          </p>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 text-sand-50">
        <Wave />
      </div>
    </header>
  );
}

/* -------------------------------------------------------- Nearby suburbs */

/** On a suburb page, link the rest of that suburb's region. */
function NearbySuburbs({ page }: { page: AreaPage }) {
  const neighbours = page.area.suburbs.filter((s) => s !== page.name);
  if (neighbours.length === 0) return null;

  return (
    <Section>
      <SectionHeading
        eyebrow="Nearby"
        title={`Also servicing ${page.area.region}`}
        intro={fillArea(areaCopy.suburbList, page.area.region)}
      />
      <p className="mx-auto mt-12 max-w-4xl text-center leading-loose">
        {neighbours.map((suburb, index) => (
          <span key={suburb}>
            <Link
              href={suburbHref(suburb)}
              className="text-sea-700 underline decoration-sand-400 underline-offset-4 transition-colors hover:text-ember-500"
            >
              {suburb}
            </Link>
            {index < neighbours.length - 1 ? ", " : ""}
          </span>
        ))}
      </p>
      <div className="mt-12 text-center">
        <Button href={`/service-areas/${page.area.slug}`} tone="outline">
          All of {page.area.region}
        </Button>
      </div>
    </Section>
  );
}
