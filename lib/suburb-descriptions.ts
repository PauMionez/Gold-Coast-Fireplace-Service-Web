/**
 * Per-suburb copy, adapted from the client-supplied Brisbane descriptions.
 *
 * A suburb listed here gets its own H1 and its own opening paragraphs, which is
 * what makes it a real page rather than the region template with the name
 * swapped in. Suburbs NOT listed here keep inheriting their region copy — that
 * is intended, and this file is meant to grow.
 *
 * Place names come from the official list of Gold Coast suburbs
 * (https://en.wikipedia.org/wiki/List_of_Gold_Coast_suburbs). Where the source
 * copy described a place rather than just a service, the suburb was chosen to
 * match: the industrial-chimney copy went to Yatala, the acreage copy to
 * Tallai, and the hinterland copy to Springbrook.
 *
 * Keyed by suburb name; lookup ignores case and punctuation.
 */
export type SuburbCopy = {
  /** Becomes the page H1, replacing "Chimney Service in X, QLD". */
  heading: string;
  /** One string per paragraph. */
  intro: string[];
};

export const suburbDescriptions: Record<string, SuburbCopy> = {
  /*
   * NEWLY WRITTEN, not from the source document. The Brisbane entry that mapped
   * here was word-for-word the generic suburb template every unlisted suburb
   * already falls back to, so Southport — the busiest suburb page on the site —
   * would have read exactly like the other 160-odd. Replace freely if the
   * client would rather supply their own.
   */
  Southport: {
    heading: "Chimney Service in Southport, QLD",
    intro: [
      "Southport has some of the oldest housing on the Coast, and the fireplaces reflect it — original open hearths in the timber homes behind the CBD, alongside freestanding heaters retrofitted into places built long before anyone worried about flue clearances. Both want a different approach to a new-build install.",
      "We sweep the full length of the flue, check the firebox, damper and cowl, and tell you what we found in plain terms. This close to the Broadwater, salt corrosion on cowls and flashings is the fault we pick up most often around Southport — cheap to sort early, expensive to leave.",
    ],
  },

  "Surfers Paradise": {
    heading: "Chimney Fireplace Cleaning in Surfers Paradise, Queensland",
    intro: [
      "Chimney fireplace cleaning keeps your fireplace operating smoothly and safely. Our experienced technicians meticulously remove creosote buildup, ash, and debris from your chimney and fireplace, ensuring proper airflow and reducing the risk of chimney fires. With our thorough cleaning process, we help improve the efficiency of your fireplace while also enhancing indoor air quality. We will maintain the cleanliness and functionality of your chimney fireplace, providing you with warmth and peace of mind during the colder months.",
    ],
  },

  Broadbeach: {
    heading: "Fireplace Interior Sweeping in Broadbeach, Queensland",
    intro: [
      "For thorough fireplace interior sweeping in Broadbeach, Queensland, rely on our expert team to remove built-up soot, ash, and debris from your fireplace system. Interior sweeping is essential for maintaining proper airflow and preventing chimney fires caused by creosote buildup.",
      "Our skilled technicians use specialized brushes and vacuum equipment to clean the firebox, smoke chamber, and flue, ensuring that every surface is free from residue and blockages. We also inspect the interior components of your fireplace for any signs of damage or wear, providing recommendations for repairs or maintenance as needed. With our meticulous approach to interior sweeping, you can enjoy a clean and safe fireplace that operates efficiently throughout the year.",
    ],
  },

  "Burleigh Heads": {
    heading: "Chimney Fireplace Sweeping in Burleigh Heads, Queensland",
    intro: [
      "A chimney sweep in Burleigh Heads starts with protecting the room. We tarp the hearth, seal the firebox opening and run an industrial soot vacuum before a brush ever touches the flue. From there the full length of the flue is swept, the firebox and smoke shelf are cleared, and the damper is checked for free movement.",
      "Once the work is finished we walk you through what we found — a cracked flue tile, a missing cowl, worn firebricks — so you know the actual condition of the appliance rather than just that it has been cleaned. Most sweeps take under an hour and leave nothing behind in the room.",
    ],
  },

  Robina: {
    heading: "Chimney Restoration in Robina, QLD",
    intro: [
      "Offering a wide range of chimney restoration services in Robina, QLD. We provide all types of chimney restoration services, including commercial chimney restoration, old chimney restoration and fireplace chimney repair services.",
      "Chimney restoration encompasses a comprehensive array of services essential for maintaining the structural integrity and safety of a chimney. From routine chimney inspections to meticulous chimney repair, including masonry restoration and tuckpointing, every aspect is meticulously addressed. Chimney rebuilding may be necessary in cases of severe deterioration, while chimney liner repair or replacement ensures proper venting and prevents hazardous buildup. Repairing or replacing the chimney crown, flue, and flashing are crucial for preventing water intrusion and preserving the chimney's longevity. Historic chimney restoration requires specialized expertise to preserve architectural integrity while ensuring functionality and safety for years to come.",
    ],
  },

  Coomera: {
    heading: "Chimney Service Company in Coomera, QLD",
    intro: [
      "As a dedicated chimney service company in Coomera, QLD, Gold Coast Fireplace Services specializes in providing comprehensive solutions for the maintenance, repair, and restoration of chimneys. Our team of skilled professionals is committed to ensuring the safety, efficiency, and longevity of your chimney system. From thorough inspections to meticulous cleaning and expert repairs, we offer a range of services tailored to meet your specific needs. Whether you require routine maintenance to prevent hazards or prompt repairs to address issues, Gold Coast Fireplace Services is equipped with the knowledge, experience, and tools to deliver exceptional results.",
    ],
  },

  Helensvale: {
    heading: "Affordable Fireplace Company in Helensvale, QLD",
    intro: [
      "In Helensvale, QLD, finding an affordable fireplace company nearby is paramount for homeowners seeking quality service without breaking the bank. Gold Coast Fireplace Services offers competitive pricing without compromising on craftsmanship or customer satisfaction. From installation to repairs and maintenance, we provide cost-effective solutions tailored to fit your budget.",
      "Whether you are looking to enhance your home with a traditional wood-burning fireplace or a modern gas insert, choosing Gold Coast Fireplace Services in Helensvale, Queensland ensures value for your investment. With our commitment to affordability and reliability, homeowners in Helensvale, QLD can enjoy the warmth and ambiance of a fireplace without exceeding their financial constraints.",
    ],
  },

  Nerang: {
    heading: "Chimney Flue Sweeping in Nerang, Queensland",
    intro: [
      "Chimney flue sweeping is a critical aspect of chimney maintenance to ensure optimal performance and safety. Our specialized services focus on thoroughly cleaning the flue, removing creosote buildup, debris, and obstructions that can impede airflow and pose fire hazards. Using state-of-the-art equipment and techniques, our skilled technicians meticulously sweep the flue from top to bottom, eliminating any potential blockages or hazards. By prioritizing regular chimney flue sweeping, we help prevent chimney fires, improve heating efficiency, and maintain indoor air quality.",
    ],
  },

  "Varsity Lakes": {
    heading: "Fireplace Repair and Replacement in Varsity Lakes, Queensland",
    intro: [
      "A fireplace repair and replacement technician specializes in the maintenance, repair, and replacement of fireplace components. Our technicians are experienced in diagnosing issues with various types of fireplaces, including wood-burning, gas, and electric models. Their expertise encompasses repairing damaged components such as fireboxes, chimneys, flue liners, and dampers, as well as replacing worn-out parts to ensure the safe and efficient operation of the fireplace. We prioritize safety, reliability, and customer satisfaction, offering homeowners peace of mind knowing their fireplace systems are in capable hands.",
    ],
  },

  "Mermaid Beach": {
    heading: "Chimney Experts in Mermaid Beach, Queensland",
    intro: [
      "As chimney experts in Mermaid Beach, Queensland, we pride ourselves on our extensive knowledge, experience, and dedication to providing top-quality chimney services. With a deep understanding of chimney construction, maintenance, and repair, we are always equipped to handle a wide range of chimney-related needs. Whether it is inspecting, cleaning, repairing, or rebuilding chimneys, we approach each job with precision and attention to detail. We prioritize customer satisfaction and safety, striving to deliver reliable solutions that exceed expectations.",
    ],
  },

  Coolangatta: {
    heading: "Chimney Flue Cleaning in Coolangatta, QLD",
    intro: [
      "Chimney flue cleaning is a crucial maintenance task to ensure the safe and efficient operation of your fireplace or wood-burning stove. Our specialized service involves removing hazardous creosote buildup, soot, and debris from the interior walls of the flue, which can obstruct airflow and increase the risk of chimney fires.",
      "We use industry-standard equipment and techniques to thoroughly clean the flue, promoting proper ventilation and reducing the potential for carbon monoxide buildup. With our meticulous approach and dedication to safety, we provide peace of mind to homeowners, knowing that their chimney flues are clean and functioning optimally, ready to provide warmth and comfort throughout the colder seasons.",
    ],
  },

  Currumbin: {
    heading: "Residential Chimney Sweeping in Currumbin, QLD",
    intro: [
      "We have been providing chimney sweeping services to residential customers for over 20 years in Currumbin, QLD. Our sweeps use specialized equipment to clean chimneys thoroughly, removing creosote build-up, debris and bird or rodent nests. We sweep both wood-burning and gas fireplaces. Schedule your annual chimney cleaning today for fire safety and optimal performance.",
    ],
  },

  Yatala: {
    heading: "Blocked Industrial Chimney Repair in Yatala, Queensland",
    intro: [
      "If you're facing issues with a blocked industrial chimney in Yatala, QLD, don't let it disrupt your operations any longer. A blocked chimney can lead to inefficient ventilation, increased risk of fires, and potential damage to your equipment.",
      "At Gold Coast Fireplace Services, we can fix blocked industrial chimneys using advanced techniques and equipment to safely and effectively clear any blockages and restore proper airflow. With our expertise, you can trust that your industrial chimney will be functioning optimally in no time, allowing you to focus on your operations with peace of mind. Don't wait until the problem escalates — give us a call to get your chimney back in top condition.",
    ],
  },

  Ashmore: {
    heading: "Wood Fireplace Services in Ashmore, QLD",
    intro: [
      "Wood fireplaces provide a timeless warmth and classic ambience to any home.",
      "The services we focus on: chimney and flue cleaning — regular cleaning to remove creosote build-up, reducing fire hazards and ensuring optimal airflow. Repair of hearths, grates, and dampers — addressing wear and tear to maintain structural integrity and proper functionality. Maintenance tips and services — providing guidance and services to promote safe, efficient burning practices.",
    ],
  },

  Labrador: {
    heading: "Fireplace Cleaning in Labrador, QLD",
    intro: [
      "At Gold Coast Fireplace Services, we understand the importance of maintaining a clean and safe fireplace. Our team of experienced professionals specializes in thorough fireplace cleaning, ensuring that every nook and cranny is free from dust, debris, and creosote buildup.",
      "We meticulously clean the firebox, flue, chimney, and surrounding areas, removing any obstructions that could pose a fire hazard or affect airflow. With our attention to detail and commitment to excellence, you can trust Gold Coast Fireplace Services to leave your fireplace sparkling clean and operating at peak efficiency.",
    ],
  },

  "Upper Coomera": {
    heading: "Brick Fireplace Refacing in Upper Coomera, QLD",
    intro: [
      "Revitalize your fireplace in Upper Coomera, QLD with our brick fireplace refacing services. Brick gives a timeless and rustic charm that can enhance the aesthetic appeal of any home. Our skilled craftsmen will carefully remove the existing facade and replace it with high-quality brick veneers, giving your fireplace a fresh and updated look. Whether you prefer a classic red brick or a more modern whitewashed finish, we have options to suit your style. Trust us to transform your fireplace into a stunning focal point that adds warmth and character to your living space.",
    ],
  },

  Mudgeeraba: {
    heading: "Wood Fireplace Refacing in Mudgeeraba, Queensland",
    intro: [
      "Bring the natural beauty of wood into your home with our wood fireplace refacing services in Mudgeeraba, QLD. Wood gives warmth and versatility, making it an excellent choice for fireplace refacing projects. Our skilled craftsmen will carefully select premium wood materials and expertly install them to create a cozy and inviting ambiance in your living space. Whether you prefer the rustic charm of reclaimed wood or the sleek look of stained hardwood, we have options to suit your preferences.",
    ],
  },

  Oxenford: {
    heading: "Affordable Fireplace Company in Oxenford, QLD",
    intro: [
      "Fireplace work in Oxenford does not need to be expensive, but it does need to be done properly. We quote before starting, so you know what the job costs and why — whether that is a straightforward annual sweep, replacing worn firebricks, or fitting a new cowl after a storm.",
      "We are not tied to any particular fireplace brand, so when a replacement or a new install is the sensible option, the recommendation comes down to your budget and the room rather than what we happen to stock. Oxenford homes get the same equipment and the same tidy finish as every other job on the run.",
    ],
  },

  Tallebudgera: {
    heading: "Classic Open Fireplace Design in Tallebudgera, QLD",
    intro: [
      "Looking to add the warmth and charm of an open fireplace to your home? Gold Coast Fireplace Services is a classic open fireplace design expert in Tallebudgera, QLD. We craft custom open fireplaces with durable materials like stone, brick, and wood.",
      "Our designers consider both aesthetics and functionality, and our designs prioritize safety, meeting all building codes. Once installed, you can cozily enjoy the crackling flames and ambient glow. Contact us for a consultation and an estimate — your home will enjoy a classic ambiance and warmth with an open fireplace design.",
    ],
  },

  "Pacific Pines": {
    heading: "Wood Fireplace Repair in Pacific Pines, QLD",
    intro: [
      "When it comes to reliable and professional wood fireplace repair, look no further than our trusted team in Pacific Pines, Queensland. Our experienced technicians are dedicated to providing top-notch repair services for wood fireplaces, ensuring safety, functionality, and aesthetic appeal. Whether you need repairs, maintenance or parts replacement, we are committed to delivering exceptional results and personalized service tailored to your specific needs.",
    ],
  },

  "Reedy Creek": {
    heading: "Affordable Wood Fireplace Repairs in Reedy Creek, Queensland",
    intro: [
      "Gold Coast Fireplace Services understands that unexpected repairs to your wood fireplace can put a strain on your budget. Serving Reedy Creek, Queensland, we provide affordable fixing solutions so you don't have to compromise on quality or safety.",
      "Our technicians will thoroughly inspect your fireplace and provide an estimate on any necessary repairs. All repairs are done according to code, so you can trust that your fireplace will function properly again without breaking the bank. Contact us today to discuss affordable options for fixing issues with your wood-burning fireplace.",
    ],
  },

  Benowa: {
    heading: "Expert Fireplace Contractors in Benowa, Queensland",
    intro: [
      "For different kinds of fireplace services like gas fireplace installation and repair, electric fireplace installation and repair, and wood fireplace installation and repair.",
      "Finding reliable fireplace contractors in Benowa, Queensland is important for homeowners seeking professional installation, repair, or maintenance services. Our contractors specialize in various fireplace types, including wood-burning, gas, electric, and ethanol, catering to diverse needs and preferences. With expertise in fireplace design, installation, and repair, we ensure quality craftsmanship and customer satisfaction. Whether it is a new fireplace installation, routine maintenance, or emergency repairs, Benowa homeowners can rely on us for prompt and reliable service.",
    ],
  },

  Tallai: {
    heading: "Residential Chimney Sweeping in Tallai, QLD",
    intro: [
      "Wood heaters work hard on the larger blocks around Tallai, and a flue that has run all winter needs clearing before the next season starts. We sweep freestanding heaters and open fireplaces alike, taking out creosote, ash and anything that has nested in the flue over the warmer months.",
      "Access gets checked first, the room is sealed off, and the soot leaves through an industrial vacuum rather than into your lounge. If the flue, cowl or firebricks need attention we will tell you on the day and quote it separately — there is no obligation to have the work done there and then.",
    ],
  },

  Miami: {
    heading: "Chimney Repair and Restoration in Miami, QLD",
    intro: [
      "Chimney repair and restoration maintains the structural integrity and safety of a chimney. Over time, chimneys can suffer from various issues such as cracks, leaks, deteriorating mortar, or damaged bricks due to exposure to weather elements or age.",
      "Professional chimney repair services address these problems by repairing or replacing damaged components, restoring the chimney to its original condition. Restoration may involve tasks like repointing mortar joints, replacing bricks, installing a new chimney cap or crown, or repairing the chimney liner. Timely repair and restoration not only ensure the safety of the chimney but also help to preserve the aesthetics and value of the property.",
    ],
  },

  "Paradise Point": {
    heading: "Chimney Installation and Maintenance in Paradise Point, QLD",
    intro: [
      "Our chimney installation and maintenance service provides comprehensive solutions tailored to ensure the safety, efficiency, and longevity of your chimney system. From initial installation to ongoing maintenance, our skilled technicians handle every aspect with precision and expertise.",
      "Whether it's installing a new chimney from scratch or upgrading an existing system, we prioritize quality craftsmanship and adherence to industry standards. Our maintenance services include regular inspections, cleaning, and repairs to address any issues promptly, preventing costly damages and ensuring optimal performance.",
    ],
  },

  Springbrook: {
    heading: "Chimney Flue Cleaning in Springbrook, QLD",
    intro: [
      "Out around Springbrook the fire tends to get lit earlier and run later than it does closer to the city, and a flue that has worked that hard builds creosote faster. Left alone it narrows the flue, weakens the draw and becomes the fuel for a chimney fire.",
      "We clean the full length of the flue rather than just the visible section, clearing soot, creosote and any nesting from the season. Springbrook is a run we make regularly, so getting booked in usually does not mean waiting weeks — and you get the same equipment and the same tidy finish as any job closer in.",
    ],
  },

  Pimpama: {
    heading: "Wood Stove Chimney Inspection in Pimpama, Queensland",
    intro: [
      "Ensure your wood stove chimney is safe and efficient with an annual inspection from Gold Coast Fireplace Services in Pimpama, Queensland. Our chimney specialists thoroughly clean and examine the entire system, inside and out.",
      "We check for cracks, creosote buildup, proper clearances and sound masonry. By catching potential issues early, we can prevent chimney fires and carbon monoxide leaks. Inspections include a written report of our findings and recommendations. Contact us today to schedule your inspection and keep your home safe.",
    ],
  },

  Maudsland: {
    heading: "Soot Removal in Maudsland, QLD",
    intro: [
      "Our soot cleanup services are designed to address all soot-related issues promptly and effectively. Soot can be stubborn and unsightly, but our experienced staff know how to tackle it and provide a high level of satisfaction. They utilize advanced techniques and equipment for thorough soot removal and leave your property clean and soot-free in Maudsland, QLD. Trust us to restore your space to its pre-soot condition with our efficient and reliable soot cleanup services.",
    ],
  },

  Worongary: {
    heading: "Chimney Repair in Worongary, Queensland",
    intro: [
      "Chimney repair is a crucial aspect of home maintenance, encompassing various tasks such as chimney maintenance, inspection, cleaning, restoration, and even rebuilding when necessary. Regular chimney maintenance, including thorough inspections and cleanings, helps prevent issues such as creosote buildup and structural damage. Chimney repair not only safeguards the chimney's functionality but also prioritizes safety, preventing hazards like chimney fires and carbon monoxide leaks.",
    ],
  },

  "Hope Island": {
    heading: "Chimney Sweep in Hope Island, QLD",
    intro: [
      "Gold Coast Fireplace Services is a professional chimney sweep service that specialises in cleaning wood heater flues and open fireplace chimneys at Hope Island and the surrounding area. Cracks and leaks can lead to heat loss or even chimney fires, and debris build-up including bird nests, leaves and similar can block your chimney and must be removed prior to use.",
    ],
  },

  "Runaway Bay": {
    heading: "Chimney Repair and Restoration in Runaway Bay, QLD",
    intro: [
      "Chimneys around Runaway Bay take a beating from summer storms. Water getting in past a failed cowl or cracked flashing is the fault we are called out to most, and it usually shows up as staining on the ceiling or a damp smell after rain long before anything looks wrong from the ground.",
      "We inspect the full run — cowl, flashing, mortar and flue — and repair what is actually failing instead of replacing the lot. Where a chimney has been left long enough that rebuilding a section is the honest answer, we will say so and quote it properly rather than patching over it.",
    ],
  },

  Tugun: {
    heading: "Chimney Inspections and Sweeping in Tugun, Queensland",
    intro: [
      "Chimney inspections and sweeping are essential components of chimney maintenance, ensuring the safety and functionality of your chimney system. Our comprehensive chimney inspection services involve thorough assessments of the chimney structure and flue, identifying any potential issues such as cracks, leaks, or blockages.",
      "Following the inspection, our skilled technicians perform meticulous chimney sweeping to remove creosote buildup, debris, and other obstructions. By combining inspections with sweeping, we not only enhance safety but also improve chimney efficiency and performance.",
    ],
  },
};

/*
 * Lookup is normalised so a page whose suburb is spelled slightly differently
 * in the service-area list still finds its copy — case, punctuation and the
 * Mount/Mt difference are all ignored.
 */
const normalise = (value: string) =>
  value
    .toLowerCase()
    .replace(/\bmount\b/g, "mt")
    .replace(/[^a-z0-9]/g, "");

const byNormalisedName = new Map(
  Object.entries(suburbDescriptions).map(([name, copy]) => [
    normalise(name),
    copy,
  ]),
);

/** Bespoke copy for a suburb, or undefined to fall back to the region template. */
export function findSuburbCopy(name: string): SuburbCopy | undefined {
  return byNormalisedName.get(normalise(name));
}
