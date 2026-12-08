import type { Metadata } from "next";
import { ProjectIndex } from "@/components/portfolio/project-index";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Hephie Creatives' brand identity, social media and event design projects, with artwork and individual project galleries.",
  robots: { index: false, follow: false },
};

export default function ProjectsPage() {
  return <ProjectIndex />;
}
