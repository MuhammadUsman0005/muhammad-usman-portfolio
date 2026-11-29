import { createFileRoute, notFound } from "@tanstack/react-router";
import { CaseStudyPage, NotFoundPage } from "@/components/portfolio/pages";
import { projects } from "@/data/projects";
import { seo, copy } from "@/data/profile";
export const Route = createFileRoute("/projects_/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) =>
    seo(
      loaderData?.title ?? copy.unavailableProject.title,
      loaderData?.description ?? copy.unavailableProject.description,
    ),
  component: CaseStudy,
  notFoundComponent: NotFoundPage,
});
function CaseStudy() {
  return <CaseStudyPage project={Route.useLoaderData()} />;
}
