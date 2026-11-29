import { createFileRoute } from "@tanstack/react-router";
import { ResumePage } from "@/components/portfolio/pages";
import { seo, copy } from "@/data/profile";
export const Route = createFileRoute("/resume")({
  head: () => seo("Resume", copy.resume.intro),
  component: ResumePage,
});
