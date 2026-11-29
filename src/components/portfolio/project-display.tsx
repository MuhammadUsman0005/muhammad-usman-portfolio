import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { copy } from "@/data/profile";
import type { Project } from "@/data/projects";
import { Chips, Dummy, Status } from "./primitives";
export function SourceLink({ project }: { project: Project }) {
  if (!project.github.url)
    return (
      <span title={copy.projects.unavailable} className="text-action text-muted-foreground">
        <Github size={13} aria-hidden="true" />
        {copy.projects.github}
        <Dummy show={project.github.isPlaceholder} />
      </span>
    );
  return (
    <Button asChild variant="journal" size="text">
      <a href={project.github.url} target="_blank" rel="noreferrer">
        <Github aria-hidden="true" />
        {copy.projects.github}
        <ArrowUpRight aria-hidden="true" />
      </a>
    </Button>
  );
}
export function CaseLink({ project }: { project: Project }) {
  return (
    <Button asChild variant="journalPrimary" size="text">
      <Link to="/projects/$slug" params={{ slug: project.slug }}>
        {copy.projects.caseStudy}
        <ArrowUpRight aria-hidden="true" />
      </Link>
    </Button>
  );
}
export function ProjectFeature({ project }: { project: Project }) {
  return (
    <article className="featured-project">
      <Link
        className="project-visual"
        to="/projects/$slug"
        params={{ slug: project.slug }}
        aria-label={`${copy.projects.caseStudy}: ${project.title}`}
      >
        <img src={project.image.src} alt={project.image.alt} />
        <span className="visual-badge">
          <Dummy show={project.image.isPlaceholder} />
        </span>
      </Link>
      <div className="featured-copy">
        <div className="flex items-center justify-between gap-3">
          <span className="mono-label text-primary">{copy.projects.featured}</span>
          <Status status={project.status} />
        </div>
        <h3>
          <Link to="/projects/$slug" params={{ slug: project.slug }}>
            {project.title}
          </Link>
        </h3>
        <p>{project.description}</p>
        <Chips items={project.tech} />
        <div className="project-actions">
          <CaseLink project={project} />
          <SourceLink project={project} />
        </div>
      </div>
    </article>
  );
}
export function ProjectRows({ items, start = 2 }: { items: Project[]; start?: number }) {
  return (
    <div className="project-list">
      {items.map((project, i) => (
        <article className="project-row" key={project.slug}>
          <span className="row-number">{String(i + start).padStart(2, "0")}</span>
          <div>
            <Link to="/projects/$slug" params={{ slug: project.slug }} className="row-title">
              {project.title}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <div className="row-category">{project.category}</div>
            <p className="row-description">{project.description}</p>
            <Chips items={project.tech} />
          </div>
          <div className="row-meta">
            <Status status={project.status} />
            <div className="project-actions">
              <CaseLink project={project} />
              <SourceLink project={project} />
            </div>
          </div>
          <div className="row-preview" aria-hidden="true">
            <img src={project.image.src} alt="" />
            <span className="visual-badge">
              <Dummy show={project.image.isPlaceholder} />
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}
export function ProjectCollection({ items }: { items: Project[] }) {
  const first = items[0];
  if (!first) return <p className="empty-state">{copy.projects.empty}</p>;
  return (
    <>
      <ProjectFeature project={first} />
      <ProjectRows items={items.slice(1)} />
    </>
  );
}
export function ArchiveLink() {
  return (
    <div className="archive-link">
      <Button asChild variant="journalPrimary" size="text">
        <Link to="/projects">
          {copy.projects.archive}
          <ArrowRight aria-hidden="true" />
        </Link>
      </Button>
    </div>
  );
}
