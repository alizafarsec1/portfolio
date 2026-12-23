import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { gsap, setupGsap } from "@/lib/gsap";
import { badges, media, profile, projects } from "@/data/content";
import { scrollToTarget } from "@/lib/smooth-scroll";
import { LogoMark, Pill, ProjectPill, useOpenBadge, useOpenProject } from "./Bits";
import { CountUp, Rise, Words } from "./Reveal";

/* ───────────── About: two statements beside a phone ───────────── */

export function About() {
  const [lead = "", ...restAbout] = profile.about;
  return (
    <section id="about" className="sec" data-nav="light">
      <div className="split">
        <div className="split__text">
          <div className="split__cell">
            <Words as="h2" className="h-statement" text={"A pipeline is not finished\nbecause it ran once."} />
          </div>
          <div className="split__cell split__cell--line">
            <Words
              as="h2"
              className="h-statement"
              text={"It should be safe to rerun,\nclear about what changed,\nand honest about the rows\nit refused."}
            />
            <Rise as="p" className="fine" delay={300}>
              {profile.skillsNote}
            </Rise>
          </div>
        </div>
        <Rise className="split__media">
          <p className="note-chip">
            <span aria-hidden="true">✳</span> Illustrative run summary
          </p>
          <div className="phone iphone iphone--crop" aria-hidden="true">
            <span className="iphone__btn iphone__btn--mute" />
            <span className="iphone__btn iphone__btn--up" />
            <span className="iphone__btn iphone__btn--down" />
            <span className="iphone__btn iphone__btn--power" />
            <div className="iphone__chassis">
              <div className="iphone__glass">
                <span className="iphone__sheen" />
                <span className="phone__island iphone__island" />
                <div className="phone__bar"><span>9:41</span><span className="phone__sig" /></div>
                <div className="phone__head"><span className="phone__avatar"><LogoMark /></span>PeopleOps pipeline</div>
                <div className="phone__chart">
                  <p className="phone__pct"><i />182k+ <small>records referenced</small></p>
                  <svg viewBox="0 0 100 44" preserveAspectRatio="none">
                    <polyline points="0,40 14,36 26,37 40,28 54,30 66,18 78,20 90,8 100,5" fill="none" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <div className="phone__tabs"><span>Ingest</span><span>Clean</span><span>Model</span><span className="is-on">Load</span></div>
                </div>
                <div className="phone__list">
                  <p>Run updates</p>
                  {profile.pipeline.slice(3).map((p) => (
                    <div key={p.id}><i /><span><b>{p.title}</b>{p.sub}</span></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Rise>
      </div>

      <div className="story">
        <div className="story__head">
          <span className="tag">{profile.aboutEyebrow}</span>
          <Words as="h2" className="h-statement" text={profile.aboutTitle} />
        </div>
        <div className="story__body">
          <Rise as="p" className="story__lead">{lead}</Rise>
          {restAbout.map((p, i) => (
            <Rise as="p" key={i} delay={i * 60}>{p}</Rise>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Case studies carousel ───────────── */

type Slide = {
  key: string;
  title: string;
  sub: string;
  description: string;
  tech: string[];
  image: string;
  stats: { label: string; value: string }[];
  slug: string;
};

const slides: Slide[] = projects.map((p) => ({
  key: p.id,
  title: p.title,
  sub: p.meta,
  description: p.description,
  tech: p.techStack,
  image: p.image,
  stats: p.metrics.slice(0, 3),
  slug: p.id,
}));

export function CaseStudies() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const open = useOpenProject();
  const [vw, setVw] = useState(1280);

  useEffect(() => {
    const on = () => setVw(window.innerWidth);
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const id = window.setInterval(() => {
      setActive((a) => (a + 1) % slides.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [paused, tick]);

  const mobile = vw < 760;
  const wide = Math.min(vw * (mobile ? 0.88 : 0.62), 900);
  const narrow = mobile ? wide * 0.7 : Math.min(vw * 0.26, 360);
  const gap = mobile ? 10 : 16;
  const offset = active * (narrow + gap) + wide / 2;
  const go = (d: number) => {
    setActive((a) => (a + d + slides.length) % slides.length);
    setTick((n) => n + 1);
  };
  const hold = () => setPaused(true);
  const release = () => setPaused(false);

  return (
    <section id="work" className="sec sec--flush" data-nav="light">
      <div className="center-head">
        <span className="tag">Case studies</span>
        <Words as="h2" className="h-display" text={"Follow the data, from\nraw file to answer."} />
      </div>
      <div
        className="reel"
        role="group"
        aria-roledescription="carousel"
        aria-label="Case studies"
        onMouseEnter={hold}
        onMouseLeave={release}
        onFocus={hold}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) release();
        }}
        onTouchStart={hold}
        onTouchEnd={release}
        onTouchCancel={release}
        style={{ "--wide": `${wide}px`, "--narrow": `${narrow}px`, "--gap": `${gap}px` } as CSSProperties}
      >
        <div className="reel__track" style={{ transform: `translate3d(calc(50vw - ${offset}px), 0, 0)` }}>
          {slides.map((s, i) => {
            const on = i === active;
            return (
              <article
                key={s.key}
                className={`slide ${on ? "is-on" : ""}`}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${slides.length}: ${s.title}`}
              >
                <button
                  type="button"
                  className="slide__media"
                  onClick={() => {
                    if (on) open(s.slug);
                    else {
                      setActive(i);
                      setTick((n) => n + 1);
                    }
                  }}
                  aria-label={on ? `Open ${s.title}` : `Show ${s.title}`}
                >
                  <img src={s.image} alt="" loading="lazy" decoding="async" />
                  <span className="slide__open">Open case study <i>↗</i></span>
                  <span className="slide__name">
                    <b>{s.title}</b>
                    <small>{s.sub}</small>
                  </span>
                </button>
                <div className="slide__info" inert={!on}>
                  <h3>{s.title}</h3>
                  <p className="slide__sub">{s.sub}</p>
                  <dl>
                    {s.stats.map((st) => (
                      <div key={st.label}>
                        <dt>{st.label}</dt>
                        <dd>{st.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="slide__ask">Want the full story?</p>
                  <ProjectPill slug={s.slug} tone="glass">Read case study</ProjectPill>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <div className="reel__nav" onMouseEnter={hold} onMouseLeave={release}>
        <button type="button" onClick={() => go(-1)} aria-label="Previous case study">
          <ChevronLeft size={16} />
        </button>
        <div className="reel__dots">
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              className={i === active ? "is-on" : ""}
              aria-label={`Show ${s.title}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => {
                setActive(i);
                setTick((n) => n + 1);
              }}
            />
          ))}
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next case study">
          <ChevronRight size={16} />
        </button>
      </div>
      <div className="pcards">
        {slides.map((s) => (
          <article className="pcard" key={s.key}>
            <div className="pcard__thumb">
              <img src={s.image} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="pcard__body">
              <ul className="pcard__pills">
                {s.tech.slice(0, 4).map((t) => (
                  <li key={t}>{t}</li>
                ))}
                {s.tech.length > 4 ? <li>+{s.tech.length - 4}</li> : null}
              </ul>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <dl className="pcard__stats">
                {s.stats.map((st) => (
                  <div key={st.label}>
                    <dt>{st.label}</dt>
                    <dd>{st.value}</dd>
                  </div>
                ))}
              </dl>
              <ProjectPill slug={s.slug} tone="glass" block>
                View Case Study →
              </ProjectPill>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ───────────── Numbers ───────────── */

export function Numbers() {
  return (
    <section className="sec sec--tight" data-nav="light">
      <div className="nums">
        {profile.stats.map((s, i) => (
          <Rise className="nums__cell" key={s.label} delay={i * 90}>
            <span className="tag">{s.label}</span>
            <div>
              <p className="nums__value"><CountUp value={s.value} /></p>
              <p className="fine">{"note" in s ? s.note : ""}</p>
            </div>
          </Rise>
        ))}
      </div>
    </section>
  );
}

/* ───────────── Skills: marquee and levels ───────────── */

const skillCodes: Record<string, string> = {
  Snowflake: "SF",
  Python: "Py",
  Pandas: "Pd",
  SQL: "SQL",
  "T-SQL": "T·S",
  "SQL Server": "MS",
  ETL: "ETL",
  "Star schema": "✦",
  "SCD Type 2": "SCD",
  "Data quality": "DQ",
  Marketplace: "MKT",
  "Git & GitHub": "Git",
};

export function Skills() {
  const run = [...profile.skills, ...profile.skills];
  return (
    <section id="skills" className="sec sec--flush" data-nav="light">
      <div className="pad"><div className="rule" /><span className="tag">Skills in practice</span></div>
      <div className="names" aria-hidden="true">
        <div className="names__run">
          {run.map((s, i) => (
            <span className="names__item" key={i}>
              <i className="names__tile"><b>{skillCodes[s.name] ?? s.name.slice(0, 2)}</b></i>
              {s.name},
            </span>
          ))}
        </div>
      </div>
      <div className="pad names__after">
        <Rise as="p" className="lede">{profile.aboutLead}</Rise>
        <Rise delay={120}>
          <Pill href={media.resume} download={profile.resumeName} external>Download my résumé</Pill>
        </Rise>
      </div>
      <div className="pad">
        <div className="rule" />
        <div className="duo">
          <div className="duo__head">
            <Words as="h2" className="h-statement" text={"What is in\nthe tanks."} />
            <p className="fine">{profile.skillsNote}</p>
          </div>
          <ul className="levels">
            {profile.skills.map((s, i) => (
              <Rise as="li" key={s.name} delay={(i % 6) * 50}>
                <div className="levels__top">
                  <b>{s.name}</b>
                  <span>{s.blurb}</span>
                  <em>{s.level}</em>
                </div>
                <div className="levels__bar"><i style={{ "--fill": s.fill } as CSSProperties} /></div>
              </Rise>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Process: accordion of pipeline stages ───────────── */

export function Process() {
  const stages = profile.pipeline;
  const [open, setOpen] = useState<string | null>(stages[0]?.id ?? null);
  const [lit, setLit] = useState<number[]>([0]);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState("Idle · 0/6 stages");
  const timers = useRef<number[]>([]);
  const main = projects.find((p) => p.id === "peopleops-data-warehouse-pipeline") ?? projects[0];

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const show = (i: number) => {
    const stage = stages[i];
    if (!stage) return;
    setOpen(stage.id);
    setLit((prev) => Array.from(new Set([...prev, i])));
  };

  const reset = () => {
    clearTimers();
    setRunning(false);
    setLit([0]);
    setOpen(stages[0]?.id ?? null);
    setStatus("Idle · 0/6 stages");
  };

  const run = () => {
    clearTimers();
    setRunning(true);
    setLit([]);
    setStatus("Running · 0/6 stages");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = reduce ? 160 : 900;
    stages.forEach((stage, i) => {
      timers.current.push(
        window.setTimeout(() => {
          setLit((prev) => Array.from(new Set([...prev, i])));
          setOpen(stage.id);
          setStatus(i === stages.length - 1 ? "Complete · 6/6 stages" : `Running · ${i + 1}/6 stages`);
          if (i === stages.length - 1) setRunning(false);
        }, i * step + 40),
      );
    });
  };

  return (
    <section id="process" className="sec" data-nav="light">
      <div className="rule" />
      <div className="duo">
        <div className="duo__head">
          <Words as="h2" className="h-statement" text={"Follow\nthe data."} />
          <p className="fine">{profile.pipelineNote}</p>
          <div className="sim__actions">
            <button type="button" className="run" onClick={run} disabled={running}>
              <span aria-hidden="true">▶</span> Run Pipeline
            </button>
            <button type="button" className="run run--ghost" onClick={reset}>
              Reset
            </button>
            <p className="sim__status" aria-live="polite">{status}</p>
          </div>
        </div>
        <div className="faq">
          <ol className="sim" role="group" aria-label="Pipeline stages">
            {stages.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  className={`${lit.includes(i) ? "is-lit" : ""} ${open === p.id ? "is-on" : ""}`}
                  onClick={() => show(i)}
                  aria-pressed={open === p.id}
                >
                  <span>0{i + 1}</span>
                  <b>{p.title}</b>
                  <small>{p.sub}</small>
                </button>
              </li>
            ))}
          </ol>
          <div className="faq__top">
            <span>Showing {stages.length} of {stages.length} stages</span>
            {main ? <ProjectPill slug={main.id}>View case study</ProjectPill> : null}
          </div>
          {stages.map((p, i) => {
            const on = open === p.id;
            return (
              <div className={`faq__item ${on ? "is-open" : ""} ${lit.includes(i) ? "is-lit" : ""}`} key={p.id}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`stage-${p.id}`}
                    onClick={() => setOpen(on ? null : p.id)}
                  >
                    <span className="faq__n">0{i + 1}</span>
                    <span className="faq__q">{p.title} <small>— {p.sub}</small></span>
                    <span className="faq__plus" aria-hidden="true"><Plus size={14} /></span>
                  </button>
                </h3>
                <div className="faq__body" id={`stage-${p.id}`} inert={!on}>
                  <div><p>{p.text}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rule rule--gap" />
      <div className="quad">
        {profile.principles.map((p, i) => (
          <Rise className="quad__cell" key={p.mark} delay={i * 80}>
            <span className="tag">{p.mark}</span>
            <div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          </Rise>
        ))}
      </div>
    </section>
  );
}

/* ───────────── Experience, growth, education ───────────── */

export function Experience() {
  return (
    <section id="experience" className="sec" data-nav="light">
      <div className="rule" />
      <div className="duo">
        <div className="duo__head">
          <Words as="h2" className="h-statement" text={"Where I am\nlearning."} />
          <p className="fine">{profile.workNote}</p>
        </div>
        <div className="rows">
          {profile.work.map((w, i) => (
            <Rise className="rows__item" key={w.org} delay={i * 80}>
              <div className="rows__head">
                <div>
                  <h3>{w.org}</h3>
                  <p>{w.role}</p>
                </div>
                <div className="rows__meta">
                  {w.badge ? <span className="tag tag--live"><i />{w.badge}</span> : null}
                  <span>{w.when}</span>
                </div>
              </div>
              <ul>
                {w.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </Rise>
          ))}
        </div>
      </div>

      <div className="rule rule--gap" />
      <div className="duo">
        <div className="duo__head">
          <Words as="h2" className="h-statement" text={"How I am\ngrowing."} />
          <p className="fine">{profile.journeyIntro}</p>
        </div>
        <ol className="path">
          {profile.journey.map((j, i) => (
            <Rise as="li" key={j.title} delay={i * 60}>
              <span className="path__n">0{i + 1}</span>
              <div>
                <h3>{j.title}</h3>
                <p className="path__meta">{j.meta}</p>
                <p>{j.text}</p>
              </div>
            </Rise>
          ))}
        </ol>
      </div>

      <div className="rule rule--gap" />
      <div className="duo">
        <div className="duo__head">
          <Words as="h2" className="h-statement" text={"Stamped\nby practice."} />
          <p className="fine">Study stamps. The Snowflake certificates live under Credentials.</p>
        </div>
        <div>
          <ul className="stamps">
            {profile.stamps.map((s, i) => (
              <Rise as="li" key={s.code} delay={i * 60}>
                <i>{s.code}</i>
                {s.name}
              </Rise>
            ))}
          </ul>
          <div className="edu">
            {profile.education.map((e) => (
              <Rise className="edu__item" key={e.title}>
                <span className="tag">Education</span>
                <h3>{e.title}</h3>
                <p>{e.place}</p>
                <p className="fine">{e.meta}</p>
              </Rise>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Résumé download ───────────── */

export function ResumeDownload() {
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState("resume.pdf · ready");
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => clearTimeout(t)), []);

  const download = (e: React.MouseEvent) => {
    e.preventDefault();
    if (running) return;
    setRunning(true);
    setStatus("fetching resume.pdf …");
    timers.current.push(
      window.setTimeout(() => {
        const a = document.createElement("a");
        a.href = media.resume;
        a.download = profile.resumeName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setStatus(`${profile.resumeName} · sent to downloads`);
        timers.current.push(window.setTimeout(() => setRunning(false), 1600));
      }, 1100),
    );
  };

  return (
    <section id="resume" className="sec" data-nav="light">
      <Rise className="resume-box">
        <div className="resume-copy">
          <span className="tag">Résumé · PDF</span>
          <h2 className="h-statement">Want it on paper?</h2>
          <p>The same one-page résumé. The download is the PDF file, not a screenshot.</p>
          <Pill href={media.resume} download={profile.resumeName} tone="solid" size="lg" icon="down" onClick={download}>
            Download my résumé
          </Pill>
          <div className={status.includes("sent") ? "dlstatus ok" : "dlstatus"} aria-live="polite">
            {status}
          </div>
        </div>
        <div className={running ? "resume-stage running" : "resume-stage"}>
          <svg viewBox="0 0 640 170" role="img" aria-label="A sketched mouse carries the résumé into a downloads folder">
            <g stroke="var(--foreground)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 134 H630" fill="none" strokeWidth="2" strokeDasharray="2 9" opacity="0.6" />
              <line className="track-fill" x1="104" y1="134" x2="556" y2="134" stroke="var(--cobalt)" strokeWidth="5" />
              <g transform="translate(78 128)">
                <g className="mouse-run">
                  <g className="mpeek">
                    <ellipse cx="0" cy="-12" rx="23" ry="13" fill="var(--card)" />
                    <circle cx="20" cy="-17" r="11" fill="var(--card)" />
                    <circle cx="15" cy="-29" r="7" fill="var(--card)" />
                    <circle cx="15" cy="-29" r="3" fill="var(--marker)" stroke="none" />
                    <circle cx="24" cy="-19" r="1.8" fill="var(--foreground)" stroke="none" />
                    <circle className="nose" cx="31" cy="-15" r="2.4" fill="var(--cobalt)" stroke="none" />
                    <path className="leg leg1" d="M-10 -2 v8" fill="none" />
                    <path className="leg leg2" d="M10 -2 v8" fill="none" />
                  </g>
                </g>
              </g>
              <g className="resume-doc">
                <rect x="36" y="56" width="60" height="74" rx="3" fill="var(--card)" />
                <path d="M84 56 v12 h12" fill="none" strokeWidth="2" />
                <text x="48" y="84" fontSize="16" fontWeight="600" fill="var(--cobalt)" stroke="none">
                  AZ
                </text>
                <path d="M46 96 h40 M46 106 h32 M46 116 h40" fill="none" strokeWidth="1.6" />
              </g>
              <g>
                <path d="M562 92 h22 l6 8 h32 v34 h-60z" fill="var(--card)" />
                <path className="folder-flap" d="M556 108 h72 l-6 26 h-60z" />
              </g>
            </g>
            <text className="resume-cap" x="592" y="160" textAnchor="middle" fontSize="15">
              downloads
            </text>
          </svg>
        </div>
      </Rise>
    </section>
  );
}

/* ───────────── Credentials & Snowflake badges ───────────── */

const WA_NUMBER = "923142376952";

const roles = [
  "Internship or trainee role",
  "Project review",
  "Snowflake warehouse",
  "PeopleOps pipeline",
  "Collaboration",
];

export function Credentials() {
  const open = useOpenBadge();
  const tilt = (e: PointerEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--ry", `${(x * 8).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
  };
  const untilt = (e: PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty("--ry", "0deg");
    e.currentTarget.style.setProperty("--rx", "0deg");
  };

  return (
    <section id="badges" className="sec badges" data-nav="light">
      <div className="center-head">
        <Words as="h2" className="h-display" text={"Badges & Certifications"} />
        <Rise as="p" className="lede badges__lede">
          Open a badge for the shield, the certificate, the issue date, and the skills behind it.
        </Rise>
      </div>
      <div className="bcards">
        {badges.map((b, i) => (
          <Rise key={b.id} className="bcard-slot" delay={i * 140}>
            <div className="bcard">
              <Link
                to="/badges/$id"
                params={{ id: b.id }}
                className="bcard__face pcard"
                onPointerMove={tilt}
                onPointerLeave={untilt}
                onClick={(e) => open(b.id, e)}
              >
              <span className="bcard__glow" aria-hidden="true" />
              <div className="pcard__thumb pcard__thumb--badge">
                <img src={b.image} alt={`${b.title} badge`} />
              </div>
              <div className="pcard__body">
                <span className="bcard__eyebrow">{b.issuer} · {b.date}</span>
                <h3>{b.title}</h3>
                <ul className="pcard__pills">
                  {b.techStack.slice(0, 2).map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                  {b.techStack.length > 2 ? <li>+{b.techStack.length - 2}</li> : null}
                </ul>
                <span className="bcard__action">View badge <span aria-hidden="true">↗</span></span>
              </div>
            </Link>
            </div>
          </Rise>
        ))}
      </div>
    </section>
  );
}

function WhatsAppForm() {
  const [role, setRole] = useState(roles[0] ?? "");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const company = String(data.get("company") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !message) {
      setNote("Name and a message are required.");
      setSent(false);
      return;
    }
    const text = `Hi Ali, this is ${name}${company ? ` from ${company}` : ""}.\nRole / project: ${role}\n${message}`;
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
    setNote("WhatsApp should open with your note. If it does not, use the number above.");
  };

  return (
    <form className="wa" onSubmit={send} noValidate>
      <div className="wa__intro">
        <span className="tag">WhatsApp</span>
        <h3>A short note, straight to my phone.</h3>
        <p>Name, company, what this is about, and a message. Nothing is stored on the site.</p>
      </div>
      <div className="wa__panel">
        <div className="wa__grid">
          <label>
            Name
            <input name="name" autoComplete="name" required placeholder="Your name" suppressHydrationWarning />
          </label>
          <label>
            Company
            <input name="company" autoComplete="organization" placeholder="Company or team" suppressHydrationWarning />
          </label>
          <label className="wa__wide">
            Role / project
            <select name="role" value={role} onChange={(e) => setRole(e.target.value)} suppressHydrationWarning>
              {roles.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </label>
          <label className="wa__wide">
            Message
            <textarea name="message" required rows={4} placeholder="The role, the stack, or which project you want to talk about." suppressHydrationWarning />
          </label>
        </div>
        <div className="wa__foot">
          <p aria-live="polite">{note}</p>
          <button type="submit" className="run">
            {sent ? "Open WhatsApp again" : "Send on WhatsApp"}
          </button>
        </div>
      </div>
    </form>
  );
}

/* ───────────── Closing scene and footer ───────────── */

const contacts = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "WhatsApp", value: profile.phone, href: profile.whatsapp },
  { label: "GitHub", value: "alizafarsec1", href: profile.github },
  { label: "LinkedIn", value: "ali-zafar-sec1", href: profile.linkedin },
];

export function Closing({ home = true }: { home?: boolean }) {
  const root = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    setupGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".closing__bg img",
        { yPercent: -12, scale: 1.15 },
        { yPercent: 6, scale: 1.02, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: true } },
      );
      gsap.fromTo(
        ".closing__card",
        { yPercent: 30, rotate: 5 },
        { yPercent: -6, rotate: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true } },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const jump = useCallback(
    (target: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (!home) return;
      e.preventDefault();
      scrollToTarget(target);
    },
    [home],
  );
  const explore = [
    { label: "About", target: "#about" },
    { label: "Case studies", target: "#work" },
    { label: "Badges", target: "#badges" },
    { label: "Process", target: "#process" },
  ];

  return (
    <section ref={root} id="contact" className="closing" data-nav="dark">
      <div className="closing__bg" aria-hidden="true">
        <img src={media.lake} alt="" width={1920} height={1088} loading="lazy" decoding="async" />
      </div>
      <div className="closing__main">
        <div className="closing__copy">
          <Words as="h2" className="h-display" text={"Good data makes\nthe right answer\neasier to find."} />
          <Rise delay={250}>
            <Pill href={`mailto:${profile.email}`} tone="glass" size="lg" icon="up">Email {profile.name.split(" ")[0]}</Pill>
          </Rise>
        </div>
        <div className="closing__card">
          <div className="closing__who">
            <img src={media.portrait} alt="" loading="lazy" decoding="async" />
            <div>
              <b>{profile.name}</b>
              <span>{profile.role}</span>
            </div>
          </div>
          <ul>
            {contacts.map((c) => (
              <li key={c.label}>
                <a href={c.href} target="_blank" rel="noreferrer">
                  <span>{c.label}</span>
                  <b>{c.value}</b>
                  <ChevronRight size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {home ? <WhatsAppForm /> : null}

      <footer className="foot">
        <div className="foot__cols">
          <div>
            <h3>Explore</h3>
            <ul>
              {explore.map((l) => (
                <li key={l.target}>
                  {home ? (
                    <a href={l.target} onClick={jump(l.target)}>{l.label}</a>
                  ) : (
                    <Link to="/" hash={l.target.slice(1)}>{l.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Get in touch</h3>
            <ul>
              {contacts.map((c) => (
                <li key={c.label}>
                  <a href={c.href} target="_blank" rel="noreferrer">{c.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="foot__note">
            <p className="note-chip note-chip--dark"><span aria-hidden="true">✳</span> Note</p>
            <p>Diagrams are reference visuals. Snowflake badges are the issued shields, not redrawn icons.</p>
          </div>
          <div>
            <h3>Details</h3>
            <ul>
              <li><a href={media.resume} download={profile.resumeName} target="_blank" rel="noreferrer">Résumé (PDF)</a></li>
              <li><span>{profile.place}</span></li>
              <li><span>{profile.batch}</span></li>
            </ul>
          </div>
        </div>
        <div className="foot__base">
          <p>
            © {profile.name} 2026 — Portfolio of a {profile.role.toLowerCase()}. {profile.quote} The projects shown here are
            practice case studies built during SMIT Batch 6, including Snowflake hands-on labs. Figures such as 182k+ records describe the working volume referenced in the PeopleOps study.
          </p>
          <p className="foot__brand"><LogoMark /> {profile.name}</p>
        </div>
      </footer>
    </section>
  );
}
