import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { motion } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile, copy } from "@/data/profile";
import { social } from "@/data/social";
const navItems = [
  { label: copy.nav.home, to: "/" },
  { label: copy.nav.about, to: "/about" },
  { label: copy.nav.projects, to: "/projects" },
  { label: copy.nav.skills, to: "/", hash: "skills" },
  { label: copy.nav.contact, to: "/contact" },
] as const;
const sections = [
  { id: "intro", number: "01", label: copy.sections.intro },
  { id: "about", number: "02", label: copy.sections.about },
  { id: "projects", number: "03", label: copy.nav.projects },
  { id: "skills", number: "04", label: copy.sections.skills },
  { id: "journey", number: "05", label: copy.sections.journey },
];
export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);
  const isActive = (item: (typeof navItems)[number]) =>
    "hash" in item
      ? location.pathname === "/" && location.hash === item.hash
      : item.to === "/"
        ? location.pathname === "/" && !location.hash
        : location.pathname.startsWith(item.to);
  return (
    <>
      <a href="#main-content" className="skip-link">
        {copy.nav.skip}
      </a>
      <header className="site-header">
        <div className="site-width header-inner">
          <Link to="/" className="brand">
            <span className="brand-symbol" aria-hidden="true">
              [u.]
            </span>
            {profile.name}
          </Link>
          <nav className="desktop-nav" aria-label={copy.nav.title}>
            {navItems.map((item) => (
              <Link
                to={item.to}
                {...("hash" in item ? { hash: item.hash } : {})}
                key={item.label}
                className={`nav-link ${isActive(item) ? "active" : ""}`}
                aria-current={isActive(item) ? "page" : undefined}
              >
                {item.label}
                {isActive(item) && (
                  <motion.span
                    layoutId="navigation-line"
                    className="nav-underline"
                    transition={{ duration: 0.2 }}
                  />
                )}
              </Link>
            ))}
            <Button asChild variant="resume" size="sm">
              <Link to="/resume">
                {copy.nav.resume}
                <ArrowUpRight />
              </Link>
            </Button>
          </nav>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="mobile-toggle"
                aria-label={copy.nav.open}
              >
                <Menu />
              </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="menu-overlay" />
              <Dialog.Content className="menu-panel" aria-describedby={undefined}>
                <div className="menu-header">
                  <Dialog.Title className="mono-label">{copy.nav.title}</Dialog.Title>
                  <Dialog.Close asChild>
                    <Button size="icon" variant="ghost" aria-label={copy.nav.close}>
                      <X />
                    </Button>
                  </Dialog.Close>
                </div>
                <nav className="menu-links" aria-label={copy.nav.title}>
                  {navItems.map((item) => (
                    <Link
                      to={item.to}
                      {...("hash" in item ? { hash: item.hash } : {})}
                      key={item.label}
                      onClick={() => setOpen(false)}
                      className={isActive(item) ? "text-primary" : ""}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Button asChild variant="resume">
                    <Link to="/resume" onClick={() => setOpen(false)}>
                      {copy.nav.resume}
                      <ArrowUpRight />
                    </Link>
                  </Button>
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </header>
    </>
  );
}
export function IndexRail() {
  const location = useLocation();
  const [active, setActive] = useState("intro");
  const home = location.pathname === "/";
  useEffect(() => {
    if (!home) return;
    const update = () => {
      let current = "intro";
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top < 210) current = section.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [home]);
  return (
    <aside className="index-rail" aria-label={copy.nav.title}>
      <div className="mono-label rail-title">{copy.nav.title} /</div>
      <nav>
        {sections.map((section) =>
          home ? (
            <a
              href={`#${section.id}`}
              key={section.id}
              className={`rail-link ${active === section.id ? "active" : ""}`}
              aria-current={active === section.id ? "location" : undefined}
            >
              <span className="rail-number">{section.number}</span>
              {section.label}
            </a>
          ) : (
            <Link to="/" hash={section.id} key={section.id} className="rail-link">
              <span className="rail-number">{section.number}</span>
              {section.label}
            </Link>
          ),
        )}
      </nav>
      <div className="mono-label rail-location">
        {profile.location}
        <br />
        {profile.role}
      </div>
    </aside>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-width footer-inner">
        <div>
          <Link to="/" className="footer-brand">
            {profile.name}
          </Link>
          <p className="footer-note">{copy.footer}</p>
        </div>
        <div className="footer-social">
          {social
            .filter((s) => !s.isPlaceholder)
            .map((s) => (
              <a href={s.url} key={s.name} target="_blank" rel="noreferrer" className="text-action">
                {s.name}
                <ArrowUpRight aria-hidden="true" />
              </a>
            ))}
        </div>
      </div>
    </footer>
  );
}
export function LocationLabel() {
  return (
    <span className="hero-location">
      <MapPin size={12} aria-hidden="true" />
      {profile.location}
    </span>
  );
}
