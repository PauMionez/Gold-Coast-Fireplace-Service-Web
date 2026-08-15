import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Reveal } from "@/components/reveal";

/* ------------------------------------------------------------------ Button */

type ButtonTone = "ember" | "sea" | "outline" | "outline-light";

const buttonTones: Record<ButtonTone, string> = {
  ember:
    "bg-ember-500 text-white hover:bg-ember-600 shadow-soft hover:shadow-lift",
  sea: "bg-sea-800 text-white hover:bg-sea-900 shadow-soft hover:shadow-lift",
  outline:
    "border border-sea-800/25 text-sea-900 hover:border-sea-800/50 hover:bg-white",
  "outline-light":
    "border border-white/35 text-white hover:border-white/70 hover:bg-white/10",
};

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-colors";

export function Button({
  tone = "ember",
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & { tone?: ButtonTone }) {
  return (
    <Link
      className={`${buttonBase} ${buttonTones[tone]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}

/* -------------------------------------------------------------- Wave edges */

/**
 * Layered wave used to transition between bands of colour. `flip` points the
 * crests upward so it can sit at the top of a section as well as the bottom.
 */
export function Wave({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block h-[52px] w-full md:h-[74px] ${flip ? "rotate-180" : ""} ${className}`}
    >
      {/* Back crest drifts; the front one holds the edge so no gap can open up */}
      <path
        d="M0 44c120-24 240-30 360-18s240 42 360 42 240-30 360-42 240-6 360 18v46H0V44Z"
        fill="currentColor"
        opacity="0.28"
        className="anim-wave"
      />
      <path
        d="M0 60c130-26 260-24 390-8s260 34 390 26 260-30 390-34 190 4 270 16v30H0V60Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* ---------------------------------------------------------- Section header */

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  /** Omit to render the section without an <h2> — see the home page gallery. */
  title?: string;
  intro?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  const isCentred = align === "center";
  return (
    <Reveal
      className={`${isCentred ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}
    >
      {eyebrow ? (
        <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{eyebrow}</p>
      ) : null}
      {title ? (
        <h2
          className={`mt-3 text-3xl leading-tight md:text-[2.6rem] ${light ? "text-white" : ""}`}
        >
          {title}
        </h2>
      ) : null}
      <div
        className={`rule-classic mt-5 ${isCentred ? "mx-auto max-w-[7rem]" : "max-w-[7rem]"} ${light ? "text-white/35" : ""}`}
      >
        <span className="text-[0.6rem] leading-none">◆</span>
      </div>
      {intro ? (
        <p
          className={`mt-5 text-[1.0625rem] leading-relaxed ${light ? "text-sea-100" : "text-ink-soft"}`}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}

/* ------------------------------------------------------------ Section shell */

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="shell">{children}</div>
    </section>
  );
}

/* ----------------------------------------------------------- Page top hero */

/** Compact hero used on every page except the home page. */
export function PageHero({
  eyebrow,
  title,
  intro,
  photo,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  /** Job photo used as the full-bleed background behind the title. */
  photo?: HeroPhoto;
}) {
  return (
    <header className="relative overflow-hidden bg-sea-900">
      {photo ? (
        /*
         * Full-bleed background. `object-cover` is required to fill the band,
         * so this photo IS cropped — the only place on the site where that
         * happens. The gallery keeps its no-crop contract.
         */
        <>
          <Image
            src={photo.src}
            alt=""
            aria-hidden="true"
            fill
            /* `preload` — `priority` is deprecated as of Next 16. This is the
               hero and the likely LCP element, so it belongs in the head. */
            preload
            sizes="100vw"
            /* Under an 85% wash, q50 is indistinguishable from q75 here and
               roughly halves the bytes of a full-bleed request. */
            quality={50}
            placeholder="blur"
            blurDataURL={photo.blurDataURL}
            className="object-cover"
          />
          {/*
           * Readability floor. Even against a pure-white patch of photo, an 85%
           * navy wash keeps white text near 9:1 contrast — comfortably past
           * WCAG AA. The gradient only deepens it further towards the base.
           */}
          <div aria-hidden="true" className="absolute inset-0 bg-sea-900/85" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-sea-900/40 via-transparent to-sea-900/80"
          />
        </>
      ) : (
        /* No photo: keep the soft glows so the band still has some depth */
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-6rem] h-80 w-80 rounded-full bg-ember-400/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-[-8rem] h-72 w-72 rounded-full bg-sea-400/25 blur-3xl"
          />
        </>
      )}

      <div
        className={`shell relative pt-20 pb-28 md:pt-28 md:pb-36 ${
          photo ? "flex min-h-[24rem] items-center md:min-h-[28rem]" : ""
        }`}
      >
        {/* `w-full` so the title wraps at max-w-3xl rather than at max-content
            once the wrapper becomes a flex item */}
        <div className="hero-in w-full max-w-3xl">
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
          <h1 className="mt-4 text-4xl leading-[1.1] text-white md:text-[3.25rem]">
            {title}
          </h1>
          {intro ? (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sea-100">
              {intro}
            </p>
          ) : null}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 text-sand-50">
        <Wave />
      </div>
    </header>
  );
}

export type HeroPhoto = {
  src: string;
  alt: string;
  blurDataURL: string;
  width: number;
  height: number;
};

/* ------------------------------------------------------------- Bullet list */

export function CheckList({
  items,
  className = "",
}: {
  items: readonly string[];
  className?: string;
}) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="group flex gap-3">
          <span
            aria-hidden="true"
            className="mt-[0.45rem] size-2 shrink-0 rotate-45 bg-ember-400 transition-transform duration-300 group-hover:rotate-[135deg] motion-reduce:group-hover:rotate-45"
          />
          <span className="text-ink-soft">{item}</span>
        </li>
      ))}
    </ul>
  );
}
