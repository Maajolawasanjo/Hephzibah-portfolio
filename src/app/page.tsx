import { About } from "@/components/home/about";
import { Contact } from "@/components/home/contact";
import { Hero } from "@/components/home/hero";
import { Mentorship } from "@/components/home/mentorship";
import { ProfessionalEducation, ProfessionalExperience, ProfessionalSkills } from "@/components/home/professional-profile";
import { Process } from "@/components/home/process";
import { SelectedWork } from "@/components/home/selected-work";
import { Services } from "@/components/home/services";
import { Testimonials } from "@/components/home/testimonials";
import { Toolkit } from "@/components/home/toolkit";

/** The former Selected Work and More Work are one image-led chapter, with an extended gallery at /projects. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <div aria-hidden="true" className="h-16 border-b border-brand-burgundy/15 sm:h-24 lg:h-32" />
      <SelectedWork />
      <div aria-hidden="true" className="pt-16 sm:pt-24 lg:pt-32">
        <div className="w-full border-t border-brand-burgundy/15" />
      </div>
      <About />
      <ProfessionalExperience />
      <ProfessionalSkills />
      <Toolkit />
      <Services />
      <ProfessionalEducation />
      <Process />
      <Mentorship />
      <Testimonials />
      <Contact />
    </>
  );
}
