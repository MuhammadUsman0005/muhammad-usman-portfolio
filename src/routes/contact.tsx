import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/portfolio/pages";
import { seo, copy } from "@/data/profile";
export const Route = createFileRoute("/contact")({
  head: () => seo("Contact", copy.contact.intro),
  component: ContactPage,
});
