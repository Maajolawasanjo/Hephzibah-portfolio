import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { SelectedWork } from "@/components/home/selected-work";
import { AboutPreview } from "@/components/home/about-preview";
import { ExpertiseExplorer } from "@/components/home/expertise-explorer";
import { Testimonials } from "@/components/home/testimonials";
import { ClosingInvitation } from "@/components/home/closing-invitation";

export const metadata: Metadata = {
  title: "Hephie Creatives | Hephzibah Uzorndu, Brand Identity Designer in Lagos",
  description: "Explore selected brand identity, graphic design and visual storytelling work by Hephzibah Uzorndu of Hephie Creatives.",
};

/** The homepage is an editorial showcase, with fuller details on dedicated pages. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <div aria-hidden="true" className="h-12 border-t border-brand-burgundy/15 sm:h-16 lg:h-20" />
      <SelectedWork />
      <AboutPreview />
      <ExpertiseExplorer />
      <Testimonials />
      <ClosingInvitation />
    </>
  );
}
