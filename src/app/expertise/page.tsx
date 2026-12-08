import type { Metadata } from "next";
import { InteriorHeading } from "@/components/layout/interior-heading";
import { ExpertiseExplorer } from "@/components/home/expertise-explorer";
import { Toolkit } from "@/components/home/toolkit";

export const metadata: Metadata = {
  title: "Expertise",
  description: "Discover Hephzibah Uzorndu's creative disciplines, design principles and professional tools.",
};

export default function ExpertisePage() {
  return (
    <>
      <InteriorHeading eyebrow="Creative expertise" title="The disciplines." description="A closer look at how I work across brand identity, graphic design, photography and visual storytelling." />
      <ExpertiseExplorer />
      <Toolkit />
    </>
  );
}