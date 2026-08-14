"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { business, nav } from "@/lib/site";
import { PhoneIcon } from "@/components/icons";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Condense the bar once the page has moved off the top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-sand-50/85 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-sand-300/80 bg-sand-50/95 shadow-soft"
          : "border-sand-300/50"
      }`}
    >
      {/*
        The bar is taller than a typical header because the supplied logo is a
        stacked lockup — the "FIREPLACE SERVICES" line stops being readable
        below about 56px of logo height, so the logo is given real room here.
      */}
      <div
        className={`shell flex items-center justify-between gap-4 transition-[height] duration-300 ${
          scrolled ? "h-[5.75rem]" : "h-[7rem]"
        }`}
      >
        {/*
          The logo already carries the full wordmark, so no adjacent text —
          it would print the business name twice. Height shrinks with the bar
          on scroll; width follows via `w-auto`.
        */}
        <Link
          href="/"
          className="group flex shrink-0 items-center"
          aria-label={`${business.name} — home`}
        >
          <Image
            src="/logo.webp"
            alt={business.name}
            width={457}
            height={291}
            /*
             * Eager rather than preloaded. The logo is above the fold on every
             * page but it is never the LCP element — the hero is — and the docs
             * warn against preloading more than one candidate per viewport.
             */
            loading="eager"
            className={`w-auto transition-[height,transform] duration-300 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100 ${
              scrolled ? "h-[4.25rem]" : "h-[5.5rem]"
            }`}
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className={`link-sweep rounded-full px-3 py-2 text-[0.8125rem] font-medium transition-colors ${
                    isCurrent(item.href)
                      ? "text-sea-900"
                      : "text-ink-soft hover:text-sea-900"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={business.phoneHref}
            className="group hidden items-center gap-2 rounded-full bg-ember-500 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-ember-600 hover:shadow-lift active:translate-y-0 motion-reduce:hover:translate-y-0 sm:inline-flex"
          >
            <PhoneIcon className="size-4 transition-transform duration-300 group-hover:-rotate-12 motion-reduce:group-hover:rotate-0" />
            {business.phone}
          </a>

          {/* Mobile / tablet menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex size-11 items-center justify-center rounded-full border border-sand-300 text-sea-900 transition-colors hover:bg-white xl:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {/* Two bars that rotate into a cross, rather than swapping icons */}
            <span aria-hidden="true" className="relative block h-2.5 w-5">
              <span
                className={`absolute left-0 block h-[1.6px] w-full rounded-full bg-current transition-transform duration-300 ease-out motion-reduce:transition-none ${
                  open ? "top-1/2 rotate-45" : "top-0 rotate-0"
                }`}
              />
              <span
                className={`absolute left-0 block h-[1.6px] w-full rounded-full bg-current transition-transform duration-300 ease-out motion-reduce:transition-none ${
                  open ? "top-1/2 -rotate-45" : "top-full rotate-0"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile / tablet panel — grid row animates to the natural height */}
      <div
        id="mobile-nav"
        aria-hidden={!open}
        className={`grid overflow-hidden border-sand-300/60 bg-sand-50 transition-[grid-template-rows,border-top-width] duration-350 ease-out xl:hidden motion-reduce:transition-none ${
          open ? "border-t" : "border-t-0"
        }`}
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        {/*
          The padding lives on the inner wrapper, not here. A `0fr` row keeps an
          automatic `auto` minimum, and this element's own padding would count
          towards it — leaking ~32px of header height while the panel is shut.
          With `overflow-hidden` and no padding of its own, its min-content
          height is zero and the row collapses completely.
        */}
        <nav
          aria-label="Mobile"
          className={`overflow-hidden transition-opacity duration-300 motion-reduce:transition-none ${
            open ? "opacity-100" : "opacity-0"
          }`}
          // Keep links out of the tab order while the panel is collapsed.
          inert={!open}
        >
          <div className="shell py-4">
            <ul className="divide-y divide-sand-200">
              {nav.map((item, index) => (
                <li
                  key={item.href}
                  className="transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none"
                  style={{
                    transitionDelay: open ? `${60 + index * 25}ms` : "0ms",
                    transform: open ? "translateY(0)" : "translateY(-6px)",
                    opacity: open ? 1 : 0,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                    className={`block py-3 text-[0.9375rem] font-medium ${
                      isCurrent(item.href) ? "text-ember-500" : "text-sea-900"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={business.phoneHref}
              className="mt-5 flex items-center justify-center gap-2 rounded-full bg-ember-500 px-6 py-3 text-sm font-semibold text-white sm:hidden"
            >
              <PhoneIcon className="size-4" />
              Call {business.phone}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
