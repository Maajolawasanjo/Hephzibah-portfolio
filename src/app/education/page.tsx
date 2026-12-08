import type { Metadata } from "next";
import Link from "next/link";
import { InteriorHeading } from "@/components/layout/interior-heading";
import { ProfessionalEducation } from "@/components/home/professional-profile";

export const metadata: Metadata = {
  title: "Education & Training",
  description: "Education, creative learning and training in Hephzibah Uzorndu's design journey.",
};

export default function EducationPage() {
  return (
    <>
      <InteriorHeading eyebrow="Learning and growth" title="Education." description="The learning experiences that form part of my creative journey, presented without unverified dates or credentials." />
      <ProfessionalEducation />
      <section className="bg-brand-lilac px-6 py-24 text-brand-purple sm:px-12">
        <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-2">
          <h2 className="portfolio-serif text-[clamp(3rem,5vw,5.5rem)] leading-none">Always <em>learning.</em></h2>
          <div className="flex flex-col items-start justify-center gap-6">
            <p className="max-w-[47ch] text-lg leading-relaxed">Learning is part of the practice: asking better questions, studying visual communication and applying that understanding in creative work.</p>
            <Link href="/expertise" className="inline-flex min-h-12 items-center rounded-full bg-brand-purple px-6 py-3 text-sm text-brand-paper">Explore my disciplines ↗</Link>
          </div>
        </div>
      </section>
    </>
  );
}