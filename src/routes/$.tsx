import { createFileRoute } from "@tanstack/react-router";
import { NotFoundPage } from "@/components/portfolio/pages";
import { seo, copy } from "@/data/profile";
export const Route = createFileRoute("/$")({
  head: () => seo("Page not found", copy.notFound.text),
  component: NotFoundPage,
});
