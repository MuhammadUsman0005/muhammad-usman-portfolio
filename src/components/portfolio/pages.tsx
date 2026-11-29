import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, Printer, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile, copy } from "@/data/profile";
import { categories, projects, filterProjects, type Category, type Project } from "@/data/projects";
import { social } from "@/data/social";
import { validateContact, type ContactValues } from "@/data/contact";
import {
  Dummy,
  SectionHeading,
  Toolbox,
  Ledger,
  Chips,
  SocialLinks,
  Status,
  ContactBand,
  Reveal,
} from "./primitives";
import { ProjectCollection, ProjectRows, SourceLink } from "./project-display";
export function PageHeader({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="page-header">
      <span className="mono-label text-primary">{label}</span>
      <h1>
        {title}
        <span className="text-primary">.</span>
      </h1>
      <p>{description}</p>
    </div>
  );
}
export function AboutPage() {
  return (
    <>
      <PageHeader
        label={copy.sections.about}
        title={copy.about.pageTitle}
        description={copy.about.subtitle}
      />
      <div className="about-full">
        <div>
          {profile.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <h3 className="mb-3 text-lg">{copy.about.background}</h3>
          <p>
            {profile.education}
            <br />
            {profile.institution}
            <br />
            {profile.location} · {profile.semester}
          </p>
          <h3 className="mb-3 text-lg">{copy.about.interests}</h3>
          <Chips items={profile.interests} />
        </div>
        <figure className="portrait-slot">
          <img src={profile.portrait.src} alt={profile.portrait.alt} />
          <figcaption>
            {copy.about.portrait}
            <Dummy show={profile.portrait.isPlaceholder} />
          </figcaption>
        </figure>
      </div>
      <section className="section">
        <SectionHeading number="04" title={copy.sections.skills} />
        <Toolbox />
      </section>
      <section className="section">
        <SectionHeading number="05" title={copy.sections.journey} />
        <Ledger />
      </section>
      <section className="section">
        <h3 className="mb-3 text-lg">{copy.about.optional}</h3>
        {profile.optionalInterests.map((p) => (
          <p className="text-muted-foreground" key={p.text}>
            {p.text} <Dummy show={p.isPlaceholder} />
          </p>
        ))}
      </section>
      <ContactBand />
    </>
  );
}
export function ProjectsPage() {
  const [category, setCategory] = useState<Category>("All");
  const reduced = useReducedMotion();
  const filtered = filterProjects(category);
  return (
    <>
      <PageHeader
        label={copy.nav.projects}
        title={copy.projects.allTitle}
        description={copy.projects.allSubtitle}
      />
      <div className="filters" aria-label={copy.nav.projects}>
        {categories.map((c) => (
          <Button
            key={c}
            variant={c === category ? "filterActive" : "filter"}
            size="sm"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
          >
            {c}
          </Button>
        ))}
      </div>
      <div className="filter-results">
        <motion.div
          key={category}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
        >
          <ProjectCollection items={filtered} />
        </motion.div>
        <p className="sr-only" role="status">
          {filtered.length} {copy.projects.count}
        </p>
      </div>
    </>
  );
}
export function verifiedResults(project: Project) {
  return project.results.filter((result) => !result.isPlaceholder);
}
export function CaseStudyPage({ project }: { project: Project }) {
  const index = projects.findIndex((p) => p.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const results = verifiedResults(project);
  return (
    <>
      <div className="pt-10">
        <Button asChild variant="journal" size="text">
          <Link to="/projects">
            <ArrowLeft />
            {copy.caseStudy.back}
          </Link>
        </Button>
      </div>
      <PageHeader
        label={project.category}
        title={project.title}
        description={project.description}
      />
      <div className="mb-6 flex flex-wrap items-center gap-5">
        <Status status={project.status} />
        {project.academic && <span className="mono-label">{copy.projects.academic}</span>}
        <SourceLink project={project} />
      </div>
      <div className="case-hero">
        <img src={project.image.src} alt={project.image.alt} />
        <span className="visual-badge">
          <Dummy show={project.image.isPlaceholder} />
        </span>
      </div>
      <div className="mb-8">
        <Chips items={project.tech} />
      </div>
      <section className="case-block">
        <h2>{copy.caseStudy.problem}</h2>
        <p>
          {project.problem.text}
          <Dummy show={project.problem.isPlaceholder} />
        </p>
      </section>
      <section className="case-block">
        <h2>{copy.caseStudy.objectives}</h2>
        <ul>
          {project.objectives.map((item) => (
            <li key={item.text}>
              {item.text}
              <Dummy show={item.isPlaceholder} />
            </li>
          ))}
        </ul>
      </section>
      <section className="case-block">
        <h2>{copy.caseStudy.solution}</h2>
        <p>
          {project.solution.text}
          <Dummy show={project.solution.isPlaceholder} />
        </p>
      </section>
      <section className="case-block">
        <h2>{copy.caseStudy.implementation}</h2>
        <p>
          {project.implementation.text}
          <Dummy show={project.implementation.isPlaceholder} />
        </p>
      </section>
      <section className="case-block">
        <h2>
          {copy.caseStudy.architecture} <Dummy show={project.architecture.isPlaceholder} />
        </h2>
        <img
          className="architecture-img"
          src={project.architecture.src}
          alt={project.architecture.alt}
        />
      </section>
      <section className="case-block">
        <h2>{copy.caseStudy.screenshots}</h2>
        <div className="screenshot-gallery">
          {project.screenshots.map((image) => (
            <figure key={image.src}>
              <img src={image.src} alt={image.alt} />
              <span className="visual-badge">
                <Dummy show={image.isPlaceholder} />
              </span>
            </figure>
          ))}
        </div>
      </section>
      <section className="case-block">
        <h2>{copy.caseStudy.results}</h2>
        {results.length ? (
          results.map((r) => <p key={r.text}>{r.text}</p>)
        ) : (
          <p>{copy.caseStudy.resultsNote}</p>
        )}
      </section>
      <section className="case-block">
        <h2>{copy.caseStudy.related}</h2>
        <ProjectRows
          items={projects.filter((p) => p.slug !== project.slug).slice(0, 2)}
          start={1}
        />
      </section>
      <nav className="project-pagination" aria-label={copy.nav.projects}>
        {previous && (
          <Link to="/projects/$slug" params={{ slug: previous.slug }}>
            <span className="mono-label">← {copy.caseStudy.previous}</span>
            {previous.title}
          </Link>
        )}
        {next && (
          <Link to="/projects/$slug" params={{ slug: next.slug }}>
            <span className="mono-label">{copy.caseStudy.next} →</span>
            {next.title}
          </Link>
        )}
      </nav>
    </>
  );
}
export function ResumePage() {
  return (
    <>
      <PageHeader
        label={copy.nav.resume}
        title={copy.resume.title}
        description={copy.resume.intro}
      />
      <div className="resume-actions">
        <span title={copy.resume.tooltip} tabIndex={0}>
          <Button disabled variant="resume">
            <Download />
            {copy.resume.download}
          </Button>
        </span>
        <Button variant="outline" onClick={() => window.print()}>
          <Printer />
          {copy.resume.print}
        </Button>
      </div>
      <article className="resume-sheet" aria-label={copy.resume.preview}>
        <div className="mb-6">
          <Dummy show={copy.resume.placeholder.isPlaceholder} />
          <p className="mt-2">{copy.resume.placeholder.text}</p>
        </div>
        <h2>{profile.name}</h2>
        <p>
          {profile.role} · {profile.location}
        </p>
        <div className="resume-section">
          <h3>{copy.resume.summary}</h3>
          <p>{profile.positioning}</p>
        </div>
        <div className="resume-section">
          <h3>{copy.resume.education}</h3>
          <p>
            {profile.education}
            <br />
            {profile.institution} · {profile.semester}
          </p>
        </div>
        <div className="resume-section">
          <h3>{copy.resume.projects}</h3>
          {projects.map((project) => (
            <div key={project.slug} className="mb-4">
              <p className="font-semibold">{project.title}</p>
              <p>{project.description}</p>
              <p>{project.tech.join(" · ")}</p>
            </div>
          ))}
        </div>
        <div className="resume-section">
          <h3>{copy.sections.contact}</h3>
          {social.map((s) => (
            <p key={s.name}>
              {s.name} <Dummy show={s.isPlaceholder} />
            </p>
          ))}
        </div>
      </article>
    </>
  );
}
export function ContactPage() {
  const [values, setValues] = useState<ContactValues>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  return (
    <>
      <PageHeader
        label={copy.nav.contact}
        title={copy.contact.title.replace(/\.$/, "")}
        description={copy.contact.intro}
      />
      <div className="contact-grid">
        <div>
          <span className="mono-label">{copy.contact.social}</span>
          <SocialLinks />
          <div className="mt-8">
            <Button asChild variant="journalPrimary" size="text">
              <Link to="/resume">
                {copy.hero.resume}
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <div>
          <p className="prototype-note">{copy.contact.note}</p>
          {submitted ? (
            <>
              <div className="success-message" role="status">
                <Check size={18} className="mb-3" />
                <p>{copy.contact.success}</p>
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  setSubmitted(false);
                  setValues({ name: "", email: "", message: "" });
                }}
              >
                {copy.contact.reset}
              </Button>
            </>
          ) : (
            <form
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                const nextErrors = validateContact(values);
                setErrors(nextErrors);
                if (Object.keys(nextErrors).length === 0) setSubmitted(true);
                else document.getElementById(Object.keys(nextErrors)[0] ?? "name")?.focus();
              }}
            >
              {(["name", "email", "message"] as const).map((field) => (
                <div className="form-field" key={field}>
                  <label htmlFor={field}>
                    {field === "name"
                      ? copy.contact.name
                      : field === "email"
                        ? copy.contact.emailLabel
                        : copy.contact.message}
                  </label>
                  {field === "message" ? (
                    <textarea
                      id={field}
                      required
                      value={values[field]}
                      aria-invalid={Boolean(errors[field])}
                      aria-describedby={errors[field] ? `${field}-error` : undefined}
                      onChange={(e) => setValues({ ...values, [field]: e.target.value })}
                    />
                  ) : (
                    <input
                      id={field}
                      type={field === "email" ? "email" : "text"}
                      required
                      autoComplete={field === "email" ? "email" : "name"}
                      value={values[field]}
                      aria-invalid={Boolean(errors[field])}
                      aria-describedby={errors[field] ? `${field}-error` : undefined}
                      onChange={(e) => setValues({ ...values, [field]: e.target.value })}
                    />
                  )}
                  {errors[field] && (
                    <p id={`${field}-error`} className="form-error" role="alert">
                      {errors[field]}
                    </p>
                  )}
                </div>
              ))}
              <Button type="submit" variant="resume">
                {copy.contact.submit}
                <ArrowRight />
              </Button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
export function NotFoundPage() {
  return (
    <div className="site-width not-found">
      <span className="mono-label text-primary">
        {copy.notFound.code} / {copy.notFound.label}
      </span>
      <h1>{copy.notFound.title}</h1>
      <p>{copy.notFound.text}</p>
      <Button asChild variant="journalPrimary" size="text">
        <Link to="/">
          {copy.notFound.action}
          <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}
export function ProjectsLoading() {
  return (
    <div className="page-header" role="status">
      {copy.projects.loading}
    </div>
  );
}
