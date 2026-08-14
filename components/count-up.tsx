"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts up to `value` the first time it scrolls into view.
 *
 * The final figure is what renders on the server, so it is correct before any
 * JavaScript runs and stays correct if none ever does — the animation only
 * ever rewinds a number that was already right. (The reference site ships a
 * counter that renders "0+" when its script doesn't fire; this avoids that.)
 */
export function CountUp({
  value,
  suffix = "",
  duration = 1400,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") return;

    let frame = 0;
    let start = 0;
    let settle = 0;

    const tick = (now: number) => {
      if (!start) start = now;
      const progress = Math.min((now - start) / duration, 1);
      // Ease out cubic — fast off the mark, settles onto the final figure.
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();

        /*
         * The count starts from the first animation frame rather than being
         * zeroed here. If frames never arrive — a background tab, a throttled
         * renderer — the figure simply stays at its real value instead of
         * freezing on "0", which is how counters like this usually break.
         */
        frame = requestAnimationFrame(tick);

        // Whatever happens to the frame loop, land on the true number.
        settle = window.setTimeout(() => setDisplay(value), duration + 400);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
    };
  }, [value, duration]);

  return (
    <span ref={ref}>
      {display.toLocaleString("en-AU")}
      {suffix}
    </span>
  );
}
