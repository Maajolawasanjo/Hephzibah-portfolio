"use client";

import { useState } from "react";
import Link from "next/link";
import { professionalProfile } from "@/content/professional";

const domainDetails = [
  {
    principles: ["Logo and visual direction", "Typography and colour systems", "Recognisable brand applications"],
    tools: ["Adobe Illustrator", "Adobe Photoshop"],
    projects: ["PROMIXRS", "SYNERGY", "SHELLY"],
  },
  {
    principles: ["Distinct visual voice", "Audience-focused communication", "Consistent personal presentation"],
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
    projects: [] as string[],
  },
  {
    principles: ["Layout and composition", "Clear typographic hierarchy", "Image-led storytelling"],
    tools: ["Adobe Photoshop", "PixelLab"],
    projects: [] as string[],
  },
  {
    principles: ["Consistent campaign visuals", "Adaptable social layouts", "Brand-led content direction"],
    tools: ["Adobe Photoshop", "PixelLab"],
    projects: ["Sage Academy"],
  },
  {
    principles: ["Composition and atmosphere", "Story-first visual choices", "Creative content editing"],
    tools: [] as string[],
    projects: [] as string[],
  },
  {
    principles: ["Listening to the brief", "Understanding the intended audience", "Collaborative refinement"],
    tools: [] as string[],
    projects: [] as string[],
  },
];

export function ExpertiseExplorer() {
  const [active, setActive] = useState(0);
  const category = professionalProfile.competencies[active];
  const details = domainDetails[active];

  return (
    <section id="expertise-disciplines" className="bg-brand-cream px-6 py-24 text-brand-purple sm:px-12 sm:py-32" aria-labelledby="disciplines-heading">
      <div className="mx-auto max-w-[1240px]">
        <p className="text-xs font-medium uppercase tracking-wide">(Creative disciplines)</p>
        <h2 id="disciplines-heading" className="portfolio-serif mt-5 text-[clamp(3.2rem,6vw,6rem)] leading-none">Explore the <em>practice.</em></h2>
        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.5fr)] lg:gap-16">
          <div aria-label="Select an expertise area" className="border-t border-brand-purple/20">
            {professionalProfile.competencies.map((skill, i) => (
              <button
                key={skill.name}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={active === i}
                className={`group flex min-h-18 w-full items-center justify-between gap-5 border-b border-brand-purple/20 px-4 py-5 text-left transition-colors motion-reduce:transition-none ${active === i ? "bg-brand-lilac" : "hover:bg-brand-lilac/50"}`}
              >
                <span className={`portfolio-serif text-[clamp(1.5rem,2.3vw,2.2rem)] leading-tight ${active === i ? "italic" : ""}`}>{skill.name}</span>
                <span aria-hidden="true" className="text-xl">{active === i ? "↗" : "→"}</span>
              </button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true" className="min-w-0 border-t border-brand-purple/25 pt-7 lg:pt-9">
            <p className="text-xs uppercase tracking-wide">({String(active+1).padStart(2,"0")} / {String(professionalProfile.competencies.length).padStart(2,"0")})</p>
            <h3 className="portfolio-serif mt-6 text-[clamp(2.7rem,4vw,4.8rem)] leading-[.98]">{category.name}</h3>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed">{category.detail}</p>
            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              <div>
                <h4 className="mb-5 text-xs font-semibold uppercase tracking-wide">Focus areas</h4>
                <ul className="space-y-4">
                  {details.principles.map((item) => <li key={item} className="flex gap-3 text-sm leading-relaxed"><span aria-hidden="true">✦</span>{item}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="mb-5 text-xs font-semibold uppercase tracking-wide">Creative tools</h4>
                {details.tools.length ? (
                  <ul className="flex flex-wrap gap-2">
                    {details.tools.map((item) => <li key={item} className="rounded-full border border-brand-purple/30 px-3 py-2 text-sm">{item}</li>)}
                  </ul>
                ) : <p className="text-sm leading-relaxed">An approach led by observation, conversation and creative decisions.</p>}
              </div>
            </div>
            <div className="mt-10 border-t border-brand-purple/25 pt-7">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wide">Related work</p>
              {details.projects.length ? <p className="text-sm leading-relaxed">{details.projects.join(" · ")}</p> : <p className="text-sm leading-relaxed">Discover examples from the broader project archive.</p>}
              <Link href="/projects" className="mt-6 inline-flex min-h-11 items-center gap-3 text-sm font-medium">View project gallery <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}