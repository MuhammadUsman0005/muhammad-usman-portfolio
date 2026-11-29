import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage, ProjectsLoading } from "@/components/portfolio/pages";
import { seo, copy } from "@/data/profile";
export const Route = createFileRoute("/projects")({
  head: () => seo("Project index", copy.projects.allSubtitle),
  component: ProjectsPage,
  pendingComponent: ProjectsLoading,
});
