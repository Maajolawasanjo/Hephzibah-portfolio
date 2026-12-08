import type { Metadata } from "next";
import Link from "next/link";
import { InteriorHeading } from "@/components/layout/interior-heading";
import { ProfessionalExperience } from "@/components/home/professional-profile";
import { professionalProfile } from "@/content/professional";

export const metadata: Metadata = {
  title: "Experience",
  description: "Explore Hephzibah Uzorndu's branding collaborations, design projects and creative experience.",
};

export default function ExperiencePage() {
  return (
    <>
      <InteriorHeading eyebrow="Creative journey" title="Experience." description="Collaborations, client briefs and projects that have shaped the way I work." />
      <ProfessionalExperience />
      <section className="bg-brand-cream px-6 py-20 text-brand-purple sm:px-12">
        <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <h2 className="portfolio-serif text-[clamp(2.7rem,5vw,5.5rem)] leading-none">Working <em>together.</em></h2>
          <div className="max-w-[55ch] space-y-5 text-base leading-relaxed">
            <p>{professionalProfile.clientWork.description}</p>
            <p>{professionalProfile.clientWork.note}</p>
            <Link href="/projects" className="inline-flex min-h-11 items-center gap-3 font-medium underline-offset-4 hover:underline">Explore the project archive <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}