import type { Metadata } from "next";
import { ProjectsIndexClient } from "@/components/projects/ProjectsIndexClient";

export const metadata: Metadata = {
  title: "Projects Portfolio",
  description:
    "Explore sample flooring installation categories by MunirAhmed across Saudi Arabia, including Vinyl, LVT, Carpet Tiles, PVC, Tiles, and Epoxy.",
};

export default function ProjectsPage() {
  return <ProjectsIndexClient />;
}
