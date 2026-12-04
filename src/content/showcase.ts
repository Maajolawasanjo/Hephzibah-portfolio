/**
 * Gallery photography is currently user-supplied visual reference material,
 * not original identity work for the named clients. Retain the verified client
 * titles but make that distinction explicit until actual artwork is provided.
 * The last entry retains an original temporary layout image (7 uploads for 8).
 * Titles / categories / images are replaceable here without changing layout.
 */
export type ShowcaseEntry = {
  slug: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  type: "verified-client" | "layout-study";
  imageSource: "supplied-reference" | "temporary-layout";
};

export const showcaseEntries: readonly ShowcaseEntry[] = [
  {
    slug: "promixrs",
    title: "PROMIXRS",
    category: "E-commerce · Logo commission",
    image: "/showcase/references/promixrs-merchandise.avif",
    imageAlt: "Reference photograph of two lime and dark teal OPay-branded bottles; not the PROMIXRS logo.",
    type: "verified-client",
    imageSource: "supplied-reference",
  },
  {
    slug: "synergy",
    title: "SYNERGY",
    category: "Technology · Logo commission",
    image: "/showcase/references/synergy-monogram.avif",
    imageAlt: "Reference image of a black geometric three-dimensional monogram on a grey background; not the SYNERGY logo.",
    type: "verified-client",
    imageSource: "supplied-reference",
  },
  {
    slug: "shelly",
    title: "SHELLY",
    category: "Fashion · Logo commission",
    image: "/showcase/references/shelly-apparel.avif",
    imageAlt: "Reference fashion mockup of two mannequins wearing green ZOE branded T-shirts; not SHELLY's original artwork.",
    type: "verified-client",
    imageSource: "supplied-reference",
  },
  {
    slug: "editorial-exploration",
    title: "Editorial Exploration",
    category: "Typography · Visual reference",
    image: "/showcase/references/editorial-wordmark.avif",
    imageAlt: "Minimal black arcture wordmark on a muted grey background, supplied as a typography reference.",
    type: "layout-study",
    imageSource: "supplied-reference",
  },
  {
    slug: "campaign-concepts",
    title: "Campaign Concepts",
    category: "Brand presentation · Visual reference",
    image: "/showcase/references/campaign-branding.avif",
    imageAlt: "Four-panel Wasman brand presentation with logo, cards, tote bag and icon mockups.",
    type: "layout-study",
    imageSource: "supplied-reference",
  },
  {
    slug: "brand-materials",
    title: "Brand Materials",
    category: "Merchandise · Visual reference",
    image: "/showcase/references/brand-materials.avif",
    imageAlt: "Teal corporate mockup assortment including water bottles, notebook, cup, cards and wristbands with generic logo placeholders.",
    type: "layout-study",
    imageSource: "supplied-reference",
  },
  {
    slug: "visual-stories",
    title: "Visual Stories",
    category: "Lifestyle imagery · Visual reference",
    image: "/showcase/references/visual-stories.avif",
    imageAlt: "Lifestyle photograph of a person carrying a dark teal Pinnacle branded tote with a white and green symbol.",
    type: "layout-study",
    imageSource: "supplied-reference",
  },
  {
    slug: "social-stories",
    title: "Social Stories",
    category: "Social content · Layout preview",
    image: "/showcase/social.svg",
    imageAlt: "Original temporary social-design composition reserved for later replacement.",
    type: "layout-study",
    imageSource: "temporary-layout",
  },
] as const;

export const homepageShowcaseEntries = showcaseEntries.slice(0, 5);
