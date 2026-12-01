import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { SHOW_PLACEHOLDER_BADGES } from "@/config";
import { copy } from "@/data/profile";
import { social } from "@/data/social";
import { skills } from "@/data/skills";
import { journey } from "@/data/journey";
import { Button } from "@/components/ui/button";
export function shouldShowPlaceholderBadge(
  isPlaceholder: boolean,
  enabled = SHOW_PLACEHOLDER_BADGES,
) {
  return isPlaceholder && enabled;
}
export function Dummy({ show = true }: { show?: boolean }) {
  return shouldShowPlaceholderBadge(show) ? <span className="dummy">{copy.dummy}</span> : null;
}
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.35 }}
    >
      {children}
    </motion.div>
  );
}
export function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="section-header">
      <span className="section-number">{number}</span>
      <span className="mono-label">{title}</span>
      <span className="section-line" />
    </div>
  );
}
export function Status({ status }: { status: string }) {
  return (
    <span className="status">
      <Check aria-hidden="true" />
      {status}
    </span>
  );
}
export function Chips({ items }: { items: string[] }) {
  return (
    <div className="chips">
      {items.map((item) => (
        <span className="chip" key={item}>
          {item}
        </span>
      ))}
    </div>
  );
}
export function SocialLinks({ email = true }: { email?: boolean }) {
  return (
    <div className="social-links">
      {social
        .filter((s) => email || !s.isPlaceholder)
        .map((s) => (
          <span className="social-item" key={s.name}>
            <Button asChild variant="journal" size="text">
              <a
                href={s.url}
                target={s.url.startsWith("http") ? "_blank" : undefined}
                rel={s.url.startsWith("http") ? "noreferrer" : undefined}
              >
                {s.name}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
            <Dummy show={s.isPlaceholder} />
          </span>
        ))}
    </div>
  );
}
export function Toolbox() {
  return (
    <>
      <div className="toolbox">
        {skills.map((group) => (
          <div className="toolbox-group" key={group.title}>
            <h3>{group.title}</h3>
            <div className="skill-list">
              {group.items.map((skill) => (
                <span className="skill-chip" key={skill.name}>
                  <span
                    className={`skill-marker ${skill.state === "learning" ? "learning" : ""}`}
                    aria-label={copy.skills[skill.state]}
                  />
                  {skill.name}
                  <Dummy show={skill.isPlaceholder} />
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="skill-legend">
        <span>
          <i className="skill-marker" />
          {copy.skills.using}
        </span>
        <span>
          <i className="skill-marker learning" />
          {copy.skills.learning}
        </span>
      </div>
    </>
  );
}
export function Ledger() {
  return (
    <div className="ledger">
      {journey.map((entry) => (
        <div className="ledger-entry" key={entry.title}>
          <div className="ledger-date">{entry.date}</div>
          <div className="ledger-body">
            <h3>
              {entry.title} <Dummy show={entry.isPlaceholder} />
            </h3>
            <p>{entry.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
export function ContactBand({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section id="contact" className="section contact-band">
      {showHeading && <SectionHeading number="07" title={copy.sections.contact} />}
      <Reveal>
        <h2>{copy.contact.title}</h2>
        <p>{copy.contact.homeIntro}</p>
        <div className="mt-5">
          <Button asChild variant="journalPrimary" size="text">
            <Link to="/contact">
              {copy.contact.action}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <SocialLinks />
        <Button asChild variant="journal" size="text" className="mt-4">
          <Link to="/resume">
            {copy.nav.resume}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </Reveal>
    </section>
  );
}
