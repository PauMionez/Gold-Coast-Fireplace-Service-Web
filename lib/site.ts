/**
 * Single source of truth for every piece of business content on the site.
 * Change a detail here and it updates across all pages, the header, the
 * footer and the page metadata.
 */

export const business = {
  name: "Gold Coast Fireplace Services",
  shortName: "Gold Coast Fireplace",
  tagline: "Keep the heat in. Keep the smoke out.",
  motto: "Professional • Punctual • Polite",
  promise: "Flat-rate pricing. No-obligation quotes. No surprises.",
  phone: "0421 833 506",
  phoneHref: "tel:+61421833506",
  // NOTE: change to goldcoastfireplaceservices@hotmail.com if the domain
  // mailbox is not set up yet — this is the only place it appears.
  email: "info@goldcoastfireplaceservices.com.au",
  facebook: "Gold Coast Fireplace Services",
  facebookUrl: "https://www.facebook.com/share/1BvMHbvzb8/",
  hours: "Mon – Fri: 7am – 5pm",
  region: "Gold Coast",
  regionLong: "the Gold Coast, Tweed, Hinterland and Logan",
  yearsExperience: 20,
  jobsCompleted: 5000,
} as const;

/**
 * Canonical origin for the live site. Used for `metadataBase`, the sitemap,
 * robots.txt and every JSON-LD block, so the domain only ever lives here.
 */
export const siteUrl = "https://www.goldcoastfireplaceservices.com.au";

/**
 * The one social-share image the site has. Next.js metadata is shallow-merged
 * per key — a page that sets its own `openGraph` replaces the layout's whole
 * object, `images` included — so any page overriding `openGraph` or `twitter`
 * must spread this back in, or the share card silently loses its image.
 */
export const defaultOgImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: business.name,
};

/** Full-bleed fireplace photo behind the home page hero. */
export const heroFireplace = {
  src: "/hero-fireplace.jpg",
  width: 1200,
  height: 800,
  blurDataURL:
    "data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAABQBACdASoUAA0APwFqrE6rJiQiMAgBYCAJZgCdMoR3ACIEHzVjcpa2YUYAAP7ln0k1o5DEA9WLKVGaimGgKhBIxHtb7mZ+MUa9njrc+kwGsqoi9QBWpk+sioBq0BSTE7Dmj/GS+sBFsph2lbwjQgAA",
};

export const emailHref = `mailto:${business.email}`;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Chimney Cleaning", href: "/services/chimney-cleaning" },
  { label: "Installation", href: "/services/fireplace-installation" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

/** Icon keys map to the components in components/icons.tsx */
export type ServiceIcon =
  | "brush"
  | "flame"
  | "wrench"
  | "shield"
  | "flue"
  | "mesh"
  | "oven"
  | "building";

export const services: {
  title: string;
  description: string;
  icon: ServiceIcon;
  href?: string;
}[] = [
  {
    title: "Chimney & Flue Cleaning",
    description:
      "Regular sweeps clear creosote and debris build-up so your fireplace runs safely and efficiently.",
    icon: "brush",
    href: "/services/chimney-cleaning",
  },
  {
    title: "Fireplace Installations",
    description:
      "Supply and installation, or installation only — fitted correctly the first time.",
    icon: "flame",
    href: "/services/fireplace-installation",
  },
  {
    // Still an offered service, but it no longer has its own page — the card
    // is unlinked, like Commercial Cleaning.
    title: "Pizza Oven Cleaning",
    description:
      "Domestic and commercial pizza ovens — ash removal, flue sweeping, dome and floor cleaning.",
    icon: "oven",
  },
  {
    title: "Commercial Cleaning",
    description:
      "Restaurants, hotels, pubs and function venues. Regular maintenance contracts available.",
    icon: "building",
  },
  {
    title: "Repairs & Maintenance",
    description:
      "From worn door seals to broken baffles, we fix the issues that stop your fireplace running well.",
    icon: "wrench",
    href: "/services/chimney-cleaning#repairs",
  },
  {
    title: "Safety Checks",
    description:
      "Complete visual inspections to catch problems before they become costly repairs.",
    icon: "shield",
    href: "/services/chimney-cleaning#safety-checks",
  },
  {
    title: "Flue Extensions & Top Caps",
    description:
      "Extend flues and fit top caps to improve draw and keep animals and debris out.",
    icon: "flue",
    href: "/services/chimney-cleaning#flue-work",
  },
  {
    title: "Chimney Dampers & Mesh",
    description:
      "Install dampers and possum/bird mesh to keep your chimney pest-free and draught-free.",
    icon: "mesh",
    href: "/services/fireplace-installation#dampers",
  },
];

export const whyChooseUs = [
  {
    title: "No-Obligation Quotes",
    description:
      "Competitive, flat-rate pricing means no surprises later — just a straightforward quote.",
  },
  {
    title: "Fully Experienced Team",
    description:
      "Years of hands-on experience across residential and commercial fireplaces of every type.",
  },
  {
    title: "Punctual & Tidy",
    description:
      "We arrive on time, work cleanly, and leave your home exactly as we found it.",
  },
];

export const testimonials = [
  {
    quote:
      "Great friendly service, happy with the install and we'll have them back for maintenance when the time comes.",
    author: "M. A.",
  },
  {
    quote:
      "Turned up on time, explained everything clearly, and left the fireplace spotless. Highly recommend.",
    author: "J. T.",
  },
  {
    quote:
      "Fair pricing and no pushy upselling — just honest advice about what our chimney actually needed.",
    author: "S. K.",
  },
];

/**
 * Job photos. Most are side-by-side before/after composites at 1920x1080,
 * which must never be cropped — half the comparison would be lost — so every
 * entry renders inside a 16:9 box with `object-contain`. The one on-the-job
 * action shot is a different ratio and simply letterboxes in that same box.
 * Add a photo to /public/gallery and append an entry here to include it.
 */
export const gallery: {
  src: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
  /** 20px-wide inline preview, shown blurred until the real photo decodes. */
  blurDataURL: string;
}[] = [
  {
    src: "/hero-chimney-sweep.jpg",
    width: 2048,
    height: 1271,
    caption: "On the roof, sweeping a flue with rods",
    alt: "Gold Coast Fireplace Services technician on a roof, sweeping a flue with rods",
    blurDataURL:
      "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAADQAwCdASoUAAwAPwFqrU8rJaQiMAgBYCAJaACdACIJ56/3soTYWqAA/cznpXt2Sa9hIEc85CSeTEwDd23q1Tk/txPtEENuhN3rp/uqSyNiRc2oH+NesWsoqgWofCmB2SgIN5YX7SEx450AAAA=",
  },
  {
    src: "/gallery/cast-iron-insert-sweep.jpg",
    width: 1920,
    height: 1080,
    caption: "Cast-iron insert — before & after a sweep",
    alt: "Lion's head cast-iron fireplace insert, shown mid-sweep with rods and soot vacuum, then cleaned and closed up",
    blurDataURL:
      "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADQAwCdASoUAAsAPwFqrE8rJiQiMAgBYCAJZwDLLBnBbHJ9DVZUE4AA+GDcQOuqP5kMXjzcfO/F4eMp48rBnCLy3so84JRwvj/gi/vlzTlBNQtbF1I953AA",
  },
  {
    src: "/gallery/heritage-tiled-fireplace.jpg",
    width: 1920,
    height: 1080,
    caption: "Heritage tiled fireplace, swept clean",
    alt: "Art Nouveau tiled cast-iron fireplace being swept, and the same firebox cleared of soot afterwards",
    blurDataURL:
      "data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAADwAwCdASoUAAsAPwFqrU6rJiQiMAgBYCAJYgCsACFSfI6xYlFdsN4AAP6FbNNqnSxJr07/m4ZgLct06ysHuDEa+pr7MTUd7OD+T0k3ea3phdFj1fatxAuWtHcJPjW2u7kSe3KQgWtDHYuLJs1aoAAA",
  },
  {
    src: "/gallery/chimney-cap-replaced.jpg",
    width: 1920,
    height: 1080,
    caption: "Blocked cowl out, new top cap fitted",
    alt: "Chimney cowl choked with creosote alongside the same flue with a new stainless top cap installed",
    blurDataURL:
      "data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAACwBACdASoUAAsAPwFqrE8rJiQiMAgBYCAJaACdMoMulE5NYraVF1UdyhmOiIaAAPvFZ5WyQEmGTFn5z4smf1r3y6ikMW5SduYKx6PXqFNLbRAqtUFwXsDYzmsbpx/4hXOf6Cj+EAiaEGiXi5JBL5X5YNioGgYAAAA=",
  },
  {
    src: "/gallery/flue-cap-creosote-cleared.jpg",
    width: 1920,
    height: 1080,
    caption: "Flue cap off, creosote cleared",
    alt: "Flue opened up on a hinterland roof, next to the mound of creosote and debris removed from inside",
    blurDataURL:
      "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAAAQBACdASoUAAsAPwFqrE6rJiQiMAgBYCAJZQCo9CFsra7dZD1XaBZOAAD9vxiImIpVjtipuxjjnT9X3LD8hZHH4g1UXd0u0mzlzUQa5BK8sg6a/szuLlujum+j35nywcqlft0BFKoZNWUbnRPgAA==",
  },
  {
    src: "/gallery/vogue-heater-firebricks.jpg",
    width: 1920,
    height: 1080,
    caption: "Glass and firebricks renewed",
    alt: "Freestanding heater with blackened glass and worn firebricks, then the same heater cleaned with fresh bricks fitted",
    blurDataURL:
      "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAADQAwCdASoUAAsAPwFqrE6rJiQiMAgBYCAJYwC2yB6xFSjoACvX6AAA/tdQNn/A0ewxClfZOcs7MeXjZRmmmUwY4wXozuHNsBOC3e+9pPUS/xQ3snpMwz3RVn4IrBRj+Hk/a1wAm7MtsAAA",
  },
  {
    src: "/gallery/freestanding-heater-repainted.jpg",
    width: 1920,
    height: 1080,
    caption: "Rusted heater stripped and repainted",
    alt: "Freestanding wood heater with a rusted top plate, and the same heater after being stripped back and repainted",
    blurDataURL:
      "data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAADQAwCdASoUAAsAPwFqrU8rJiQiMAgBYCAJQAAEe3nCYeOCR947CgAAzCVVFtRfmCos+7RTVM0KdFtwCAfDCeVxu5oh1QwOCUg/YZiL4L5vcRHpPHh+yXiC9oEgEPnFN3Uh3Bkn/Q5T/GYRDSyt7laaUgyNE1N3EjDr3IooMtA+Y0AgAAA=",
  },
  {
    src: "/gallery/sauna-heater-flue.jpg",
    width: 1920,
    height: 1080,
    caption: "Sauna heater flue re-run",
    alt: "Sauna wood heater with an offset flue, and the same heater after the flue was re-run straight through the roof",
    blurDataURL:
      "data:image/webp;base64,UklGRngAAABXRUJQVlA4IGwAAADQAwCdASoUAAsAPwFqrE8rJiQiMAgBYCAJbACdAB43UDmfyZY08GAA/s224Ny79T7WYL1KltmtGB3qrEDDw5zNOdS7oCuCVoEJmcyIYsxVGkxW4GifNU2n2ZRTCF2iaQgKuaCna0o/gRx6AAA=",
  },
];

export const faqs = [
  {
    question: "Why do I need to clean my chimney?",
    answer:
      "Creosote is a flammable substance that builds up in your chimney and fireplace as a result of burning wood. Build-up causes draw issues, poor performance, smoke blowing back into the room, and can lead to chimney fires if not cleared.",
  },
  {
    question: "What does a chimney sweep involve?",
    answer:
      "We tarp off the area around your stove or fireplace, seal the firebox opening, and use an industrial soot vacuum while brushing the full length of the flue. Once finished, we let you know about any issues, missing parts, or repairs we'd recommend.",
  },
  {
    question: "How long does a chimney sweep take?",
    answer:
      "An average sweep takes around 45 minutes from arrival to finishing up, though this can vary depending on the condition of the fireplace and access to the flue.",
  },
  {
    question: "Does someone need to be home while you work?",
    answer:
      "No, as long as we can access the fireplace. We're happy to work with whatever arrangement suits you.",
  },
  {
    question: "Is the process messy or noisy?",
    answer:
      "We take care to leave no mess behind. There is a period of noise during the sweep, usually around five minutes, so it's a good idea to keep pets somewhere calm while we work.",
  },
  {
    question: "How often should I have my chimney cleaned?",
    answer:
      "Once a year is the general recommendation from fireplace manufacturers, though homes that use their fireplace heavily may benefit from more frequent servicing.",
  },
  {
    question: "Can I light my fire the night before a sweep?",
    answer:
      "We ask that you don't. Fireplaces can retain heat for up to 24 hours, and a cold fire lets us do the job safely and thoroughly.",
  },
  {
    question: "Do you service pizza ovens as well as fireplaces?",
    answer:
      "Yes. We clean both domestic and commercial wood-fired pizza ovens — ash removal, flue sweeping, and cleaning the dome and cooking floor. Restaurants, pubs and function venues can arrange a regular maintenance contract.",
  },
];

/** Faults listed on the chimney cleaning page and every area page. */
export const commonProblems = [
  "Broken baffles or top plate",
  "Broken door glass",
  "Worn door or window seals",
  "Birds nesting in the flue or firebox",
  "Blowback — smoke coming back into the room",
  "Sticky air slides",
  "Broken door knobs",
  "Scratched or worn paint on the flue",
  "Worn out air tubes",
  "Water leaking onto the fire",
];

/**
 * Shared copy for the generated area pages. `{area}` is replaced with the
 * suburb or region name. Kept here so the wording only ever lives in one place
 * across all 200-odd generated pages.
 */
export const areaCopy = {
  heading: ["A local sweep,", "without the wait"],
  /** Lead paragraph on a single-suburb page. */
  suburbIntro:
    "Chimney service entails the inspection, cleaning, maintenance, and repair of chimneys to ensure their safe and efficient operation. Professional chimney sweeps are trained to assess the condition of chimneys, removing creosote buildup, debris, and blockages that can pose fire hazards or hinder proper airflow. Regular chimney service not only reduces the risk of chimney fires but also enhances indoor air quality by preventing the release of harmful gases like carbon monoxide.",
  /** Lead paragraph on a whole-region page. */
  regionIntro:
    "Keep your fireplace safe, efficient, and performing at its best with our professional chimney cleaning services in {area}. We remove soot, creosote, blockages, and debris to improve airflow and reduce the risk of chimney fires. Whether you have a wood-burning fireplace, stove, or flue, our experienced team provides reliable, thorough, and affordable service for residential and commercial properties. We take pride in delivering clean workmanship, honest advice, and dependable customer service to help keep your home warm and safe year-round.",
  /** Second paragraph, identical on both. */
  experience:
    "After 20 years across South East Queensland we've worked on just about every appliance and flue arrangement going — open masonry fireplaces, modern inserts, freestanding wood heaters and everything fitted in between.",
  suburbList:
    "We service the whole of {area}. If your suburb is on this list we can get to you — and if it isn't, it's still worth a call, because we cover more ground than fits on one page.",
} as const;

/**
 * Look up a job photo by path so inner pages can reuse one without repeating
 * its blur placeholder. Throws during the build on a bad path — a silently
 * missing photo would otherwise ship unnoticed.
 */
export function galleryPhoto(src: string) {
  const found = gallery.find((photo) => photo.src === src);
  if (!found) {
    throw new Error(`galleryPhoto: no photo registered for "${src}"`);
  }
  return found;
}

export function fillArea(template: string, area: string) {
  return template.replaceAll("{area}", area);
}

export type StateCode = "QLD" | "NSW";

type ServiceAreaSeed = {
  region: string;
  state: StateCode;
  suburbs: string[];
};

const serviceAreaSeed: ServiceAreaSeed[] = [
  {
    region: "Northern Gold Coast",
    state: "QLD",
    suburbs: [
      "Coomera",
      "Upper Coomera",
      "Pimpama",
      "South Stradbroke",
      "Oxenford",
      "Helensvale",
      "Hope Island",
      "Sanctuary Cove",
      "Paradise Point",
      "Hollywell",
      "Runaway Bay",
      "Biggera Waters",
      "Coombabah",
      "Arundel",
      "Parkwood",
      "Pacific Pines",
      "Gaven",
      "Maudsland",
      "Willow Vale",
      "Wongawallan",
      "Kingsholme",
      "Ormeau",
      "Ormeau Hills",
      "Yatala",
      "Stapylton",
      "Norwell",
      "Jacobs Well",
      "Woongoolba",
      "Steiglitz",
      "Alberton",
      "Gilberton",
      "Luscombe",
      "Guanaba",
      "Cedar Creek",
      "Hotham Creek",
    ],
  },
  {
    region: "Central Gold Coast",
    state: "QLD",
    suburbs: [
      "Southport",
      "Labrador",
      "Ashmore",
      "Molendinar",
      "Nerang",
      "Carrara",
      "Bundall",
      "Benowa",
      "Surfers Paradise",
      "Main Beach",
      "Chevron Island",
      "Broadbeach",
      "Broadbeach Waters",
      "Mermaid Beach",
      "Mermaid Waters",
      "Nobby Beach",
      "Miami",
      "Clear Island Waters",
      "Highland Park",
      "Merrimac",
      "Robina",
      "Varsity Lakes",
      "Burleigh Heads",
      "Burleigh Waters",
      "Reedy Creek",
      "Andrews",
    ],
  },
  {
    region: "Southern Gold Coast",
    state: "QLD",
    suburbs: [
      "Palm Beach",
      "Elanora",
      "Currumbin",
      "Currumbin Waters",
      "Currumbin Valley",
      "Tallebudgera",
      "Tallebudgera Valley",
      "Tugun",
      "Bilinga",
      "Coolangatta",
      "Kirra",
      "Rainbow Bay",
      "Currumbin Beach",
    ],
  },
  {
    region: "Gold Coast Hinterland",
    state: "QLD",
    suburbs: [
      "Mudgeeraba",
      "Bonogin",
      "Neranwood",
      "Tallai",
      "Worongary",
      "Gilston",
      "Advancetown",
      "Mount Nathan",
      "Clagiraba",
      "Springbrook",
      "Austinville",
      "Numinbah Valley",
      "Natural Bridge",
      "Canungra",
      "Witheren",
      "Wonglepong",
      "Beechmont",
      "Lower Beechmont",
      "Sarabah",
      "Illinbah",
      "Ferny Glen",
      "Tamborine Mountain",
      "North Tamborine",
      "Eagle Heights",
    ],
  },
  {
    region: "Tweed & Northern NSW",
    state: "NSW",
    suburbs: [
      "Tweed Heads",
      "Tweed Heads South",
      "Tweed Heads West",
      "Banora Point",
      "Terranora",
      "Bilambil",
      "Bilambil Heights",
      "Carool",
      "Cobaki",
      "Piggabeen",
      "Duranbah",
      "Chinderah",
      "Fingal Head",
      "Kingscliff",
      "Casuarina",
      "Cudgen",
      "Bogangar",
      "Cabarita Beach",
      "Hastings Point",
      "Pottsville",
      "Murwillumbah",
      "Condong",
      "Tumbulgum",
      "Uki",
      "Chillingham",
      "Tyalgum",
      "Crystal Creek",
      "Burringbar",
      "Mooball",
      "Stokers Siding",
      "Dunbible",
      "Kunghur",
      "Doon Doon",
    ],
  },
  {
    region: "Logan & Beenleigh",
    state: "QLD",
    suburbs: [
      "Beenleigh",
      "Eagleby",
      "Mount Warren Park",
      "Bethania",
      "Waterford",
      "Waterford West",
      "Loganholme",
      "Tanah Merah",
      "Cornubia",
      "Shailer Park",
      "Daisy Hill",
      "Springwood",
      "Rochedale South",
      "Underwood",
      "Slacks Creek",
      "Woodridge",
      "Kingston",
      "Logan Central",
      "Marsden",
      "Crestmead",
      "Browns Plains",
      "Regents Park",
      "Heritage Park",
      "Hillcrest",
      "Boronia Heights",
      "Park Ridge",
      "Munruben",
      "Logan Reserve",
      "Chambers Flat",
      "Buccan",
      "Logan Village",
      "Bannockburn",
      "Windaroo",
      "Bahrs Scrub",
      "Belivah",
      "Wolffdene",
      "Stockleigh",
      "Yarrabilba",
      "Jimboomba",
      "Cedar Grove",
      "Cedar Vale",
      "Greenbank",
      "New Beith",
      "Flagstone",
      "Veresdale",
      "Woodhill",
    ],
  },
  {
    region: "Scenic Rim",
    state: "QLD",
    suburbs: [
      "Beaudesert",
      "Tamborine",
      "Gleneagle",
      "Kooralbyn",
      "Rathdowney",
      "Hillview",
      "Kerry",
      "Laravale",
      "Innisplain",
      "Josephville",
      "Tabragalba",
      "Biddaddaba",
      "Darlington",
      "Christmas Creek",
      "Running Creek",
      "Palen Creek",
      "Boonah",
      "Kalbar",
      "Aratula",
      "Roadvale",
      "Harrisville",
      "Peak Crossing",
      "Mount Alford",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Derived area index — powers /service-areas/[slug] for every region and     */
/*  suburb. Slugs are generated, so adding a suburb above adds its page.       */
/* -------------------------------------------------------------------------- */

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replaceAll("&", "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const stateNames: Record<StateCode, string> = {
  QLD: "Queensland",
  NSW: "New South Wales",
};

export type ServiceArea = ServiceAreaSeed & {
  slug: string;
  stateLong: string;
};

export const serviceAreas: ServiceArea[] = serviceAreaSeed.map((area) => ({
  ...area,
  slug: slugify(area.region),
  stateLong: stateNames[area.state],
}));

export type AreaPage =
  | { kind: "region"; slug: string; name: string; area: ServiceArea }
  | { kind: "suburb"; slug: string; name: string; area: ServiceArea };

/** Every generated area page, regions first then their suburbs. */
export const areaPages: AreaPage[] = serviceAreas.flatMap((area) => [
  { kind: "region" as const, slug: area.slug, name: area.region, area },
  ...area.suburbs.map((suburb) => ({
    kind: "suburb" as const,
    slug: slugify(suburb),
    name: suburb,
    area,
  })),
]);

const areaPageBySlug = new Map(areaPages.map((page) => [page.slug, page]));

export function findAreaPage(slug: string): AreaPage | undefined {
  return areaPageBySlug.get(slug);
}

export function suburbHref(suburb: string) {
  return `/service-areas/${slugify(suburb)}`;
}

export function regionHref(area: ServiceArea) {
  return `/service-areas/${area.slug}`;
}

export const totalSuburbs = serviceAreas.reduce(
  (sum, area) => sum + area.suburbs.length,
  0,
);

/**
 * Google Maps query for an area page — shared by the embedded map and the
 * "Get directions" link so they always point at the same place. Uses Maps'
 * public URL endpoints rather than the JS/Embed API, so no API key is needed.
 */
export function areaMapQuery(page: AreaPage): string {
  return page.kind === "region"
    ? `${page.name}, ${page.area.stateLong}, Australia`
    : `${page.name}, ${page.area.state}, Australia`;
}

export function areaMapEmbedSrc(page: AreaPage): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(areaMapQuery(page))}&output=embed`;
}

export function areaMapDirectionsHref(page: AreaPage): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(areaMapQuery(page))}`;
}
