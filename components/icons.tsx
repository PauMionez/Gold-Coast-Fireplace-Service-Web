import type { SVGProps } from "react";
import type { ServiceIcon } from "@/lib/site";

type IconProps = SVGProps<SVGSVGElement>;

/** Shared stroke settings keep the whole set looking like one hand drew it. */
function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

function BrushIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M16 3v11" />
      <path d="M10 14h12l-1.5 4h-9L10 14Z" />
      <path d="M12 18v6M16 18v7M20 18v6" />
      <path d="M8 28h16" />
    </Svg>
  );
}

function FlameIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M16 3c4 4.5 6.5 7.8 6.5 12a6.5 6.5 0 1 1-13 0C9.5 10.8 12 7.5 16 3Z" />
      <path d="M16 13c1.7 2 2.6 3.4 2.6 5a2.6 2.6 0 1 1-5.2 0c0-1.6.9-3 2.6-5Z" />
      <path d="M7 28h18" />
    </Svg>
  );
}

function WrenchIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M21.5 4a5.5 5.5 0 0 0-5 8L6 22.5V27h4.5l10.4-10.5A5.5 5.5 0 1 0 21.5 4Z" />
      <path d="M9.5 22.5 12 25" />
    </Svg>
  );
}

function ShieldIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M16 3 5.5 6.5v8C5.5 21.4 10 26.6 16 29c6-2.4 10.5-7.6 10.5-14.5v-8L16 3Z" />
      <path d="m11.5 15.5 3.2 3.2 6-6.4" />
    </Svg>
  );
}

function FlueIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M8 8h16l-2.5 3h-11L8 8Z" />
      <path d="M11.5 11v17M20.5 11v17" />
      <path d="M11.5 19h9" />
      <path d="M16 3v2.5M11 4.5 12.5 6M21 4.5 19.5 6" />
    </Svg>
  );
}

function MeshIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="5" y="5" width="22" height="22" rx="2.5" />
      <path d="M12.3 5v22M19.7 5v22M5 12.3h22M5 19.7h22" />
    </Svg>
  );
}

function OvenIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 24c0-7.2 5.4-13 12-13s12 5.8 12 13" />
      <path d="M11 24a5 5 0 0 1 10 0" />
      <path d="M2.5 24h27" />
      <path d="M22 11V6M22 6c0-1.2 1-2 2-2M25 11V7.5" />
    </Svg>
  );
}

function BuildingIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 28V9l9-4v23" />
      <path d="M14 14h13v14" />
      <path d="M2.5 28h27" />
      <path d="M8.5 12.5v2M8.5 18v2M18.5 18.5v2M22.5 18.5v2" />
    </Svg>
  );
}

const serviceIcons: Record<
  ServiceIcon,
  (props: IconProps) => React.ReactElement
> = {
  brush: BrushIcon,
  flame: FlameIcon,
  wrench: WrenchIcon,
  shield: ShieldIcon,
  flue: FlueIcon,
  mesh: MeshIcon,
  oven: OvenIcon,
  building: BuildingIcon,
};

export function ServiceIconGlyph({
  name,
  ...props
}: IconProps & { name: ServiceIcon }) {
  const Glyph = serviceIcons[name];
  return <Glyph {...props} />;
}

/* ---------- Interface icons ---------- */

export function PhoneIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M11.5 4.5H7A2.5 2.5 0 0 0 4.5 7c0 11 9.5 20.5 20.5 20.5A2.5 2.5 0 0 0 27.5 25v-4.5l-6-2.5-3 3.5a20.6 20.6 0 0 1-7.5-7.5l3.5-3-3-6.5Z" />
    </Svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="7" width="25" height="18" rx="2.5" />
      <path d="m4.5 9 11.5 8.5L27.5 9" />
    </Svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="16" cy="16" r="12.5" />
      <path d="M16 8.5V16l5.5 3.5" />
    </Svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M16 29s10-9.2 10-16a10 10 0 1 0-20 0c0 6.8 10 16 10 16Z" />
      <circle cx="16" cy="13" r="3.8" />
    </Svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Svg strokeWidth={2} {...props}>
      <path d="m6 16.5 6.5 6.5L26 9.5" />
    </Svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.9 28V17.7h3.5l.5-4h-4v-2.6c0-1.2.3-2 2-2h2.1V5.5c-.4 0-1.6-.2-3-.2-3 0-5.1 1.8-5.1 5.2v3.2H11v4h3.9V28h4Z" />
    </svg>
  );
}

/*
 * The placeholder BrandMark that used to live here has been removed — the
 * header and footer now use the real logo artwork from /public.
 */
