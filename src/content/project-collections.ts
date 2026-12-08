import { showcaseEntries, type ShowcaseEntry } from "@/content/showcase";

/**
 * Projects are based exclusively on artwork supplied for this portfolio.
 * Multiple campaign pieces for one client are grouped rather than presented as
 * unrelated client commissions. Do not add fictional dates, results or roles.
 */
export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  artwork: readonly ShowcaseEntry[];
};

function groupKey(entry: ShowcaseEntry): string {
  if (/^madrid[1-5]$/.test(entry.slug)) return "madrid-food-vibes";
  if (/^ens[1-9]$/.test(entry.slug)) return "eat-n-smile";
  return entry.slug;
}

function clientName(entry: ShowcaseEntry): string {
  if (/^madrid[1-5]$/.test(entry.slug)) return "Madrid Food Vibes";
  if (/^ens[1-9]$/.test(entry.slug)) return "Eat'n'Smile";
  return entry.title;
}

function projectSummary(category: string, title: string, pieces: number): string {
  const kind = category === "Brand Identity"
    ? "brand identity artwork"
    : category === "Social Media Design"
      ? "social media design"
      : category === "Church & Event Flyers"
        ? "event and church flyer design"
        : category === "Birthday Flyers"
          ? "birthday flyer design"
          : "visual design";
  return pieces > 1
    ? `A collection of ${pieces} ${kind} pieces for ${title}.`
    : `Selected ${kind} for ${title}.`;
}

function buildProjects(): PortfolioProject[] {
  const grouped = new Map<string, ShowcaseEntry[]>();
  for (const entry of showcaseEntries) {
    if (entry.imageSource !== "original-artwork") continue;
    const key = groupKey(entry);
    const collection = grouped.get(key);
    if (collection) collection.push(entry);
    else grouped.set(key, [entry]);
  }
  return [...grouped.values()].map((artwork) => {
    const first = artwork[0];
    const title = clientName(first);
    return {
      slug: first.slug,
      title,
      category: first.category,
      summary: projectSummary(first.category, title, artwork.length),
      artwork,
    };
  });
}

export const portfolioProjects: readonly PortfolioProject[] = buildProjects();
export const portfolioCategories = [...new Set(portfolioProjects.map((project) => project.category))];
export function getPortfolioProject(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((project) => project.slug === slug);
}
