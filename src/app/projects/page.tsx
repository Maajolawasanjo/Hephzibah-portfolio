import type { Metadata } from "next";
import Link from "next/link";
import { ShowcaseTile } from "@/components/portfolio/showcase-tile";
import { showcaseEntries } from "@/content/showcase";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore original brand identity, social media designs and event flyers by Hephie Creatives.",
  robots: { index: false, follow: false },
};

/**
 * Seven tiles form three complete asymmetric rows on wide screens:
 * 5/7, 4/4/4, and 5/7 columns. No equal-sized card grid or empty final slot.
 * Portrait-friendly heights keep reference imagery close to its source ratio;
 * the tiles themselves are filled edge-to-edge.
 */
const mosaicTiles = [
  { span: "lg:col-span-5", media: "aspect-[4/5] lg:aspect-auto lg:h-[38rem]" },
  { span: "lg:col-span-7", media: "aspect-square lg:aspect-auto lg:h-[38rem]" },
  { span: "lg:col-span-4", media: "aspect-square lg:aspect-auto lg:h-[25rem]" },
  { span: "lg:col-span-4", media: "aspect-square lg:aspect-auto lg:h-[25rem]" },
  { span: "lg:col-span-4", media: "aspect-square lg:aspect-auto lg:h-[25rem]" },
  { span: "lg:col-span-5", media: "aspect-[4/5] lg:aspect-auto lg:h-[38rem]" },
  { span: "sm:col-span-2 lg:col-span-7", media: "aspect-square lg:aspect-auto lg:h-[38rem]" },
] as const;

/** Image-led gallery; preview visuals are replaced through one central content file. */
export default function ProjectsPage() {
  return (
    <section aria-labelledby="projects-gallery-heading" className="bg-brand-cream pb-24 text-brand-burgundy sm:pb-32">
      <div className="mx-auto w-full max-w-[1680px] px-6 pb-12 pt-20 sm:px-12 sm:pb-20 sm:pt-28 lg:px-[clamp(3rem,6.8vw,8rem)]">
        <p className="text-xs font-medium uppercase tracking-[0.1em]">(Hephie Creatives / The archive)</p>
        <h1 id="projects-gallery-heading"
          className="portfolio-serif mt-8 max-w-[13ch] text-[clamp(4.5rem,9vw,10rem)] italic leading-[0.82] tracking-[-0.075em]">
          project<br />gallery.
        </h1>
        <p className="mt-10 max-w-[53ch] text-base leading-relaxed sm:mt-14 sm:text-lg">
          A collection of brand identities, social media campaigns and event designs by Hephie Creatives.
        </p>
        <Link href="/#selected-work"
          className="mt-8 inline-flex min-h-11 items-center gap-3 rounded-full bg-brand-burgundy px-5 py-2 text-sm font-medium text-brand-cream transition-opacity hover:opacity-80">
          <span aria-hidden="true">←</span> Featured selection
        </Link>
      </div>
      <div className="mx-auto max-w-[1680px] px-6 sm:px-10 lg:px-16 xl:px-24">
        <nav aria-label="Project categories" className="flex flex-wrap gap-3 pb-12">
          {Array.from(new Set(showcaseEntries.map(project => project.category))).map(category => (
            <a key={category} href={"#" + category.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="rounded-full border border-brand-burgundy/30 px-5 py-3 text-sm hover:bg-brand-burgundy hover:text-brand-cream">{category}</a>
          ))}
        </nav>
        {Array.from(new Set(showcaseEntries.map(project => project.category))).map(category => {
          const projects = showcaseEntries.filter(project => project.category === category);
          return (
            <section key={category} id={category.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="scroll-mt-32 pb-20">
              <h2 className="portfolio-serif mb-8 text-[clamp(2.5rem,5vw,5rem)] italic leading-none">{category}</h2>
              <div data-gallery-grid className="grid min-w-0 grid-cols-1 items-start gap-x-4 gap-y-9 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-14">
                {projects.map((project, index) => {
                  const remaining = projects.length - index;
                  const tile = mosaicTiles[index % mosaicTiles.length];
                  const single = remaining === 1 && (index % 7 === 0 || index % 7 === 2 || index % 7 === 5);
                  const pair = index % 7 === 2 && remaining === 2;
                  const secondPair = index % 7 === 3 && remaining === 1;
                  return (
                    <div key={project.slug} className={`min-w-0 ${single ? "sm:col-span-2 lg:col-span-12" : pair || secondPair ? "lg:col-span-6" : tile.span}`}>
                      <ShowcaseTile project={project} index={index + 1} placement="gallery" galleryMediaClass={tile.media} />
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
