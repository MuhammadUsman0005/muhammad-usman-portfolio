import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile, copy } from "@/data/profile";
import { projects } from "@/data/projects";
import { SectionHeading, Reveal, Toolbox, Ledger, Dummy, ContactBand } from "./primitives";
import { ProjectCollection, ArchiveLink } from "./project-display";
import { LocationLabel } from "./layout";
export function Home() {
  const reduced = useReducedMotion();
  return (
    <>
      <section className="hero" id="intro">
        <div className="hero-topline">
          <span className="mono-label">{copy.eyebrow}</span>
          <LocationLabel />
        </div>
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1>
            {profile.name}
            <span className="text-primary">.</span>
          </h1>
        </motion.div>
        <motion.p
          className="hero-role"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.35 }}
        >
          {profile.role}
        </motion.p>
        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.18, duration: 0.35 }}
        >
          {profile.positioning}
        </motion.p>
        <div className="hero-actions">
          <Button asChild variant="journalPrimary" size="text">
            <Link to="/projects">
              {copy.hero.projects}
              <ArrowUpRight />
            </Link>
          </Button>
          <Button asChild variant="journal" size="text">
            <Link to="/about">
              {copy.hero.about}
              <ArrowUpRight />
            </Link>
          </Button>
          <Button asChild variant="journal" size="text">
            <Link to="/resume">
              {copy.hero.resume}
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <div className="hero-bottom">
          <span className="mono-label">{copy.hero.note}</span>
          <ArrowDown size={15} className="text-muted-foreground" aria-hidden="true" />
        </div>
      </section>
      <section id="about" className="section">
        <SectionHeading number="02" title={copy.sections.about} />
        <Reveal>
          <div className="about-grid">
            <div className="about-copy">
              {profile.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <Button asChild variant="journalPrimary" size="text">
                <Link to="/about">
                  {copy.about.link}
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
            <div className="currently">
              <span className="mono-label">{copy.about.currently}</span>
              <ul>
                {profile.currently.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>
      <section id="projects" className="section">
        <SectionHeading number="03" title={copy.sections.projects} />
        <Reveal>
          <div className="section-intro">
            <h2>{copy.projects.subtitle}</h2>
          </div>
          <ProjectCollection items={projects} />
          <ArchiveLink />
        </Reveal>
      </section>
      <section id="skills" className="section">
        <SectionHeading number="04" title={copy.sections.skills} />
        <Reveal>
          <div className="section-intro">
            <h2>{copy.skills.subtitle}</h2>
            <p>{copy.skills.note}</p>
          </div>
          <Toolbox />
        </Reveal>
      </section>
      <section id="journey" className="section">
        <SectionHeading number="05" title={copy.sections.journey} />
        <Reveal>
          <div className="section-intro">
            <h2>{copy.journey.subtitle}</h2>
          </div>
          <Ledger />
        </Reveal>
      </section>
      <section id="work" className="section">
        <SectionHeading number="06" title={copy.sections.work} />
        <Reveal>
          <div className="section-intro">
            <h2>{copy.work.title}</h2>
          </div>
          <div className="principles">
            {copy.work.items.map((item, i) => (
              <div className="principle" key={item.title}>
                <span className="section-number">{String(i + 1).padStart(2, "0")}</span>
                <h3>
                  {item.title} <Dummy show={item.isPlaceholder} />
                </h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
      <ContactBand />
    </>
  );
}
