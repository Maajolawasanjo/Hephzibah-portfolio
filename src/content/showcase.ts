/**
 * Project-display content only. Original identity artwork has not arrived.
 * Replace images, labels and descriptions here without changing the UI layout.
 */
export type ShowcaseEntry = {
  slug: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  type: "verified-client" | "layout-study";
};

export const showcaseEntries: readonly ShowcaseEntry[] = [
  { slug: "promixrs", title: "PROMIXRS", category: "E-commerce · Logo commission", image: "/showcase/commerce.svg", imageAlt: "Temporary retail stationery composition, not PROMIXRS original artwork.", type: "verified-client" },
  { slug: "synergy", title: "SYNERGY", category: "Technology · Logo commission", image: "/showcase/technology.svg", imageAlt: "Temporary technology screen composition, not SYNERGY original artwork.", type: "verified-client" },
  { slug: "shelly", title: "SHELLY", category: "Fashion · Logo commission", image: "/showcase/fashion.svg", imageAlt: "Temporary fashion editorial composition, not SHELLY original artwork.", type: "verified-client" },
  { slug: "editorial-exploration", title: "Editorial Exploration", category: "Design direction · Layout study", image: "/showcase/editorial.svg", imageAlt: "Original temporary typographic artwork for the layout preview.", type: "layout-study" },
  { slug: "campaign-concepts", title: "Campaign Concepts", category: "Visual campaigns · Layout study", image: "/showcase/campaign.svg", imageAlt: "Original temporary poster artwork for the layout preview.", type: "layout-study" },
  { slug: "brand-materials", title: "Brand Materials", category: "Stationery · Layout study", image: "/showcase/stationery.svg", imageAlt: "Original temporary stationery artwork for the layout preview.", type: "layout-study" },
  { slug: "visual-stories", title: "Visual Stories", category: "Photography · Layout study", image: "/showcase/photo.svg", imageAlt: "Original temporary photo-inspired artwork for the layout preview.", type: "layout-study" },
  { slug: "social-stories", title: "Social Stories", category: "Social media · Layout study", image: "/showcase/social.svg", imageAlt: "Original temporary social-design artwork for the layout preview.", type: "layout-study" },
] as const;

export const homepageShowcaseEntries = showcaseEntries.slice(0, 5);
