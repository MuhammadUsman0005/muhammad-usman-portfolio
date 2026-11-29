import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/portfolio/pages";
import { seo, profile } from "@/data/profile";
export const Route = createFileRoute("/about")({
  head: () => seo("About", profile.intro[0] ?? profile.positioning),
  component: AboutPage,
});
