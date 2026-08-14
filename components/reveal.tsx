"use client";

import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";

type RevealVariant = "rise" | "fade" | "pop";

const variantClass: Record<RevealVariant, string> = {
  rise: "reveal-rise",
  fade: "reveal-fade",
  pop: "reveal-pop",
};

/**
 * Reveals its children the first time they scroll into view.
 *
 * The displaced starting state lives in CSS behind a `.js` ancestor class, so
 * without JavaScript the content simply renders in place — nothing is ever
 * hidden from a crawler. Under `prefers-reduced-motion: reduce` the CSS drops
 * the transform and transition entirely.
 */
export function Reveal({
  children,
  as: Tag = "div",
  variant = "rise",
  delay = 0,
  className = "",
  once = true,
  id,
}: {
  children: ReactNode;
  as?: ElementType;
  variant?: RevealVariant;
  /** Stagger in milliseconds. */
  delay?: number;
  className?: string;
  once?: boolean;
  /** Set when the element is an in-page anchor target. */
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // No observer support: reveal straight away by touching the DOM directly,
    // rather than kicking off another render pass just to set a flag.
    if (typeof IntersectionObserver === "undefined") {
      node.dataset.visible = "true";
      return;
    }

    let heard = false;

    const observer = new IntersectionObserver(
      (entries) => {
        heard = true;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setVisible(false);
          }
        }
      },
      // Start the transition slightly before the element reaches the fold.
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    observer.observe(node);

    /*
     * Failsafe. An IntersectionObserver always delivers an initial callback
     * for each target shortly after observe(), intersecting or not. If nothing
     * has arrived, observers aren't running in this environment — so reveal
     * everything rather than leave the page blank. Content being visible
     * without the animation is always better than content that never appears.
     */
    const failsafe = window.setTimeout(() => {
      if (!heard) {
        observer.disconnect();
        setVisible(true);
      }
    }, 1200);

    return () => {
      window.clearTimeout(failsafe);
      observer.disconnect();
    };
  }, [once]);

  return (
    <Tag
      ref={ref}
      id={id}
      data-visible={visible ? "true" : "false"}
      style={delay ? { "--reveal-delay": `${delay}ms` } : undefined}
      className={`reveal ${variantClass[variant]} ${className}`}
    >
      {children}
    </Tag>
  );
}
