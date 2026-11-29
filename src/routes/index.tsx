import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/portfolio/home";
import { seo, profile } from "@/data/profile";
export const Route = createFileRoute("/")({
  head: () => seo("AI/ML Student Developer", profile.positioning),
  component: Home,
});
