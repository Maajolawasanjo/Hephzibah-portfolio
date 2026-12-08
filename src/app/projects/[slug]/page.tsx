import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShowcaseTile } from "@/components/portfolio/showcase-tile";
import { getPortfolioProject, portfolioProjects } from "@/content/project-collections";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return portfolioProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioProject(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title + " — Project",
    description: project.summary,
    robots: { index: false, follow: false },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getPortfolioProject(slug);
  if (!project) notFound();

  return (
    <main className="bg-brand-cream pb-28 text-brand-purple">
      <div className="mx-auto w-full max-w-[1200px] px-6 pb-16 pt-20 sm:px-12 sm:pb-24 sm:pt-28">
        <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium transition-opacity hover:opacity-65">
          <span aria-hidden="true">←</span> Back to all projects
        </Link>
        <p className="mt-14 text-xs font-medium uppercase tracking-[.12em]">({project.category})</p>
        <h1 className="portfolio-serif mt-5 max-w-[16ch] break-words text-[clamp(3.5rem,7.5vw,8.5rem)] leading-[.92] tracking-[-.055em]">{project.title}</h1>
        <p className="mt-8 max-w-[55ch] text-lg leading-relaxed">{project.summary}</p>
        <div className="mt-12 grid gap-7 border-y border-brand-purple/20 py-7 sm:grid-cols-3 sm:gap-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide opacity-65">Category</p>
            <p className="mt-2 text-base">{project.category}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide opacity-65">Artwork</p>
            <p className="mt-2 text-base">{project.artwork.length} {project.artwork.length === 1 ? "design" : "designs"}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide opacity-65">Portfolio</p>
            <p className="mt-2 text-base">Hephie Creatives</p>
          </div>
        </div>
      </div>
      <section aria-labelledby="project-work-heading" className="mx-auto w-full max-w-[1200px] px-6 sm:px-12">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[.12em]">(A closer look)</p>
            <h2 id="project-work-heading" className="portfolio-serif mt-4 text-[clamp(2.7rem,5vw,5rem)] leading-none">The <em>artwork.</em></h2>
          </div>
          <p className="max-w-[32ch] text-sm leading-relaxed opacity-75">Select an image to view it at full size. Use the arrows to explore the project collection.</p>
        </div>
        <div className="grid min-w-0 items-start gap-6 sm:grid-cols-2 sm:gap-8">
          {project.artwork.map((item, index) => (
            <ShowcaseTile key={item.slug} project={item} index={index+1} placement="gallery" collection={project.artwork} />
          ))}
        </div>
      </section>
      <div className="mx-auto mt-16 flex max-w-[1200px] flex-wrap justify-between gap-5 px-6 sm:px-12">
        <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand-purple/30 px-6 py-2.5 text-sm">← All projects</Link>
        <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-purple px-6 py-2.5 text-sm text-brand-paper">Discuss a project <span aria-hidden="true">↗</span></Link>
      </div>
    </main>
  );
}
