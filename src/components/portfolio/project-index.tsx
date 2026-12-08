"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  portfolioCategories,
  portfolioProjects,
  type PortfolioProject,
} from "@/content/project-collections";

const INITIAL_COUNT = 12;
const PAGE_COUNT = 12;

function ProjectCard({ project }: { project: PortfolioProject }) {
  const cover = project.artwork[0];
  return (
    <article
      id={project.slug}
      data-portfolio-project
      data-category={project.category}
      className="group min-w-0 scroll-mt-28 overflow-hidden rounded-[22px] border border-brand-purple/15 bg-[var(--brand-surface)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-brand-royal/55 hover:shadow-[0_18px_45px_-22px_rgba(0,0,0,.55)] motion-reduce:transform-none motion-reduce:transition-none"
    >
      <Link href={`/projects/${project.slug}`} aria-label={`Explore ${project.title}`} className="relative block aspect-[16/10] w-full overflow-hidden bg-brand-lilac focus-visible:outline-offset-[-4px]">
        <Image
          src={cover.image}
          alt={cover.imageAlt}
          fill
          unoptimized
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 48vw, 580px"
          className="object-contain p-3 transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none sm:p-5"
        />
        <span className="pointer-events-none absolute left-4 top-4 max-w-[75%] rounded-full border border-brand-purple/10 bg-brand-paper/95 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[.07em] text-brand-purple shadow-sm sm:left-5 sm:top-5">{project.category}</span>
        {project.artwork.length > 1 && (
          <span className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-brand-purple px-3 py-1.5 text-xs font-medium text-brand-paper sm:bottom-5 sm:right-5">{project.artwork.length} designs</span>
        )}
      </Link>
      <div className="flex flex-col gap-4 px-5 pb-6 pt-6 sm:px-7 sm:pb-7">
        <div className="flex min-w-0 items-start justify-between gap-3">
          <h3 className="portfolio-serif min-w-0 break-words text-[clamp(1.8rem,2.6vw,2.8rem)] leading-[1.04] tracking-[-.035em] text-brand-purple">{project.title}</h3>
          <span aria-hidden="true" className="shrink-0 text-lg text-brand-royal">↗</span>
        </div>
        <p className="max-w-[50ch] text-sm leading-relaxed text-brand-plum/85">{project.summary}</p>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-brand-purple/15 px-3 py-1 text-[0.72rem] text-brand-purple">{project.category}</span>
          <span className="rounded-full border border-brand-purple/15 px-3 py-1 text-[0.72rem] text-brand-purple">{project.artwork.length === 1 ? "1 artwork" : `${project.artwork.length} artworks`}</span>
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 border-t border-brand-purple/15 pt-5">
          <Link href={`/projects/${project.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-brand-purple/20 bg-brand-lilac px-5 py-2.5 text-sm font-semibold text-brand-purple transition-colors hover:border-brand-purple hover:bg-brand-purple hover:text-brand-paper motion-reduce:transition-none">
            View project <span aria-hidden="true">↗</span>
          </Link>
          <span className="text-xs text-brand-purple/65">Hephie Creatives</span>
        </div>
      </div>
    </article>
  );
}

export function ProjectIndex() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return portfolioProjects.filter((project) => {
      if (category !== "All" && project.category !== category) return false;
      if (!query) return true;
      const haystack = [
        project.title,
        project.category,
        project.summary,
        ...project.artwork.map((item) => item.title),
      ].join(" ").toLowerCase();
      return haystack.includes(query);
    });
  }, [category, search]);

  useEffect(() => {
    // Preserve existing homepage deep links to gallery artwork.
    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (hash && portfolioProjects.some((project) =>
      project.slug === hash || project.artwork.some((item) => item.slug === hash))) {
      const frame = window.requestAnimationFrame(() => setVisibleCount(portfolioProjects.length));
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  useEffect(() => {
    if (visibleCount !== portfolioProjects.length) return;
    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (!hash) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [visibleCount]);

  const shown = filtered.slice(0, visibleCount);
  const left = shown.filter((_, i) => i % 2 === 0);
  const right = shown.filter((_, i) => i % 2 === 1);

  function chooseCategory(value: string) {
    setCategory(value);
    setVisibleCount(INITIAL_COUNT);
  }

  return (
    <div className="min-w-0 bg-brand-cream text-brand-purple">
      <header className="mx-auto flex min-h-[43vh] w-full max-w-[1280px] flex-col justify-center px-6 pb-12 pt-24 sm:px-12 sm:pb-16 sm:pt-32">
        <p className="text-xs font-medium uppercase tracking-[.15em]">(My work / The archive)</p>
        <h1 id="projects-gallery-heading" className="portfolio-serif mt-7 max-w-[15ch] text-[clamp(3.7rem,7vw,7rem)] leading-[.95] tracking-[-.065em]">
          Creative work, <em>made visible.</em>
        </h1>
        <p className="mt-8 max-w-[57ch] text-base leading-relaxed sm:text-lg">
          Explore brand identities, social media graphics and event designs. Each project opens into its own space, with more of the artwork beyond the homepage.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3" aria-label="Project filters">
          <button
            type="button"
            aria-label={searchOpen ? "Close project search" : "Search projects"}
            aria-controls="project-search"
            aria-expanded={searchOpen}
            onClick={() => { setSearchOpen((open) => !open); if (searchOpen) { setSearch(""); setVisibleCount(INITIAL_COUNT); } }}
            className={`flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors motion-reduce:transition-none ${searchOpen ? "border-brand-purple bg-brand-purple text-brand-paper" : "border-brand-purple/25 bg-brand-paper text-brand-purple hover:border-brand-purple"}`}
          >
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.6" /><path d="m16 16 4.5 4.5" /></svg>
          </button>
          {["All", ...portfolioCategories].map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => chooseCategory(item)}
              className={`min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition-colors motion-reduce:transition-none ${category === item ? "border-brand-purple bg-brand-purple text-brand-paper" : "border-brand-purple/25 bg-transparent text-brand-purple hover:border-brand-purple hover:bg-brand-lilac"}`}
            >
              {item}
            </button>
          ))}
        </div>
        <div id="project-search" hidden={!searchOpen} className="mt-5 w-full max-w-[34rem]">
          <label htmlFor="project-search-input" className="mb-2 block text-sm font-medium">Search by name, category or design</label>
          <input
            id="project-search-input"
            type="search"
            value={search}
            onChange={(event) => { setSearch(event.target.value); setVisibleCount(INITIAL_COUNT); }}
            placeholder="Find a project..."
            className="block min-h-12 w-full rounded-lg border border-brand-purple/30 bg-[var(--brand-surface)] px-4 py-3 text-brand-purple outline-none placeholder:text-brand-purple/50 focus-visible:border-brand-purple focus-visible:ring-2 focus-visible:ring-brand-purple/25"
          />
        </div>
        <p role="status" aria-live="polite" className="mt-5 text-sm text-brand-purple/70">{filtered.length} {filtered.length === 1 ? "project" : "projects"} found</p>
      </header>

      <section className="mx-auto w-full max-w-[1280px] px-6 pb-28 sm:px-12 sm:pb-36" aria-label="Project collection">
        {filtered.length ? (
          <>
            <div data-projects-grid className="grid min-w-0 grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-9">
              <div className="flex min-w-0 flex-col gap-8 md:gap-9">
                {left.map((project) => <ProjectCard key={project.slug} project={project} />)}
              </div>
              <div className="flex min-w-0 flex-col gap-8 md:gap-9 md:pt-14">
                {right.map((project) => <ProjectCard key={project.slug} project={project} />)}
              </div>
            </div>
            {shown.length < filtered.length && (
              <div className="mt-14 flex flex-col items-center gap-3">
                <p className="text-sm text-brand-purple/70">Showing {shown.length} of {filtered.length} projects</p>
                <button type="button" onClick={() => setVisibleCount((count) => count + PAGE_COUNT)} className="min-h-12 rounded-full border border-brand-purple bg-brand-purple px-7 py-3 text-sm font-medium text-brand-paper transition-colors hover:bg-brand-royal motion-reduce:transition-none">
                  Show more projects <span aria-hidden="true">↗</span>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="py-24 text-center" role="status">
            <h2 className="portfolio-serif text-[clamp(2.5rem,5vw,4rem)]">No matching projects.</h2>
            <p className="mt-4 text-base">Try a different search or category.</p>
            <button className="mt-7 min-h-11 rounded-full bg-brand-purple px-6 py-3 text-sm text-brand-paper" type="button" onClick={() => { setSearch(""); setCategory("All"); setVisibleCount(INITIAL_COUNT); }}>
              Clear filters
            </button>
          </div>
        )}
      </section>

      <section className="bg-brand-purple px-6 py-24 text-center text-brand-paper sm:px-12 sm:py-32">
        <p className="text-xs uppercase tracking-[.13em]">(Your next creative chapter)</p>
        <h2 className="portfolio-serif mx-auto mt-6 max-w-[13ch] text-[clamp(3rem,6vw,6.5rem)] leading-[.95] tracking-[-.06em]">Let&apos;s create something <em>meaningful.</em></h2>
        <Link href="/contact" className="mt-9 inline-flex min-h-12 items-center rounded-full bg-brand-paper px-7 py-3 text-sm font-medium text-brand-purple transition-opacity hover:opacity-80">
          Contact me <span aria-hidden="true" className="ml-2">↗</span>
        </Link>
      </section>
    </div>
  );
}
