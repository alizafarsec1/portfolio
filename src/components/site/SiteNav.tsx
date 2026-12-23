import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { media, profile } from "@/data/content";
import { scrollToTarget } from "@/lib/smooth-scroll";
import { LogoMark } from "./Bits";

const links = [
  { label: "Badges", target: "#badges" },
  { label: "About", target: "#about" },
  { label: "Case studies", target: "#work" },
  { label: "Skills", target: "#skills" },
  { label: "Process", target: "#process" },
  { label: "Experience", target: "#experience" },
  { label: "Résumé", target: "#resume" },
  { label: "Contact", target: "#contact" },
];

/** Floating controls: logo, menu and the résumé button. Colors follow the section underneath. */
export function SiteNav({ home = true }: { home?: boolean }) {
  const [tone, setTone] = useState<"dark" | "light">(home ? "dark" : "light");
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    const update = () => {
      let current: "dark" | "light" = home ? "dark" : "light";
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= 40 && r.bottom > 40) current = s.dataset["nav"] === "dark" ? "dark" : "light";
      }
      setTone(current);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const ticks = 5;
  const active = Math.min(ticks - 1, Math.floor(progress * ticks));

  return (
    <>
      <header className={`nav nav--${tone}`}>
        <div className="nav__left">
          {home ? (
            <a
              href="#top"
              className="nav__logo"
              aria-label={`${profile.name} — back to top`}
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#top");
              }}
            >
              <LogoMark />
            </a>
          ) : (
            <Link to="/" className="nav__logo" aria-label={`${profile.name} — home`}>
              <LogoMark />
            </Link>
          )}
          <div className="nav__menuwrap">
            <button
              type="button"
              className="nav__menu"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className={`nav__burger ${open ? "is-open" : ""}`} aria-hidden="true">
                <i />
                <i />
              </span>
              {open ? "Close" : "Menu"}
            </button>
            <nav id="site-menu" className={`menu ${open ? "is-open" : ""}`} aria-label="Sections" inert={!open}>
              <ul>
                {links.map((l, i) => (
                  <li key={l.target} style={{ transitionDelay: `${open ? 60 + i * 40 : 0}ms` }}>
                    {home ? (
                      <a
                        href={l.target}
                        onClick={(e) => {
                          e.preventDefault();
                          setOpen(false);
                          scrollToTarget(l.target);
                        }}
                      >
                        <span>0{i + 1}</span>
                        {l.label}
                      </a>
                    ) : (
                      <Link to="/" hash={l.target.slice(1)} onClick={() => setOpen(false)}>
                        <span>0{i + 1}</span>
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <p className="menu__foot">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </p>
            </nav>
          </div>
        </div>
        <div className="nav__right">
          <p className="nav__note">
            <span aria-hidden="true">✳</span>
            {profile.place}
          </p>
          <a className="nav__cta" href={media.resume} download={profile.resumeName} target="_blank" rel="noreferrer">
            Download résumé
          </a>
        </div>
      </header>
      <div className={`ticks ticks--${tone}`} aria-hidden="true">
        {Array.from({ length: ticks }, (_, i) => (
          <i key={i} className={i === active ? "is-on" : ""} />
        ))}
      </div>
    </>
  );
}
