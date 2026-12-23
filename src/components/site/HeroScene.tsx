import { useEffect, useRef, type CSSProperties } from "react";
import { gsap, ScrollTrigger, setupGsap } from "@/lib/gsap";
import { createHalftone, sweepFront, type HalftoneState } from "@/lib/halftone";
import { media, profile, projects } from "@/data/content";
import { scrollToTarget } from "@/lib/smooth-scroll";
import { Pill, ProjectPill } from "./Bits";

const RECORDS = 182000;

const steps = [
  {
    title: "Understand the data.",
    text: profile.journey[0]?.text ?? "",
  },
  {
    title: "Build repeatable ETL.",
    text: profile.journey[2]?.text ?? "",
  },
  {
    title: "Explain the answer.",
    text: "Answer a business question in SQL that another person can audit — a number you can trace back to a source row.",
  },
];

const rawFiles = ["employees.csv", "biometric_punches.csv", "leave_requests.json", "payroll_lines.csv", "shift_roster.csv"];

function Spark({ points, tone = "signal" }: { points: string; tone?: "signal" | "alert" }) {
  return (
    <svg viewBox="0 0 100 40" className={`spark spark--${tone}`} preserveAspectRatio="none" aria-hidden="true">
      <polyline points={points} fill="none" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      <polygon points={`0,40 ${points} 100,40`} opacity="0.18" />
    </svg>
  );
}

function Bars({ values }: { values: number[] }) {
  return (
    <div className="bars" aria-hidden="true">
      {values.map((v, i) => (
        <i key={i} className={v < 0 ? "is-down" : ""} style={{ height: `${Math.abs(v)}%` }} />
      ))}
    </div>
  );
}

type Card = { x: number; y: string; w: number; ry: number; rx: number; rz: number; depth: number; body: React.ReactNode };

const cards: Card[] = [
  {
    x: -26, y: "23%", w: 210, ry: 24, rx: 4, rz: -4, depth: 26,
    body: (
      <>
        <div className="fc__row"><b>fact_attendance</b><span>T-SQL</span></div>
        <Bars values={[30, 45, -20, 60, 38, -28, 70, 52, 80, -18, 64, 90]} />
      </>
    ),
  },
  {
    x: 30, y: "31%", w: 230, ry: -22, rx: 6, rz: 5, depth: 34,
    body: (
      <>
        <div className="fc__row"><span>Records referenced</span></div>
        <div className="fc__big">182k+</div>
        <Spark points="0,34 12,30 22,32 34,22 46,25 58,16 70,18 82,9 100,4" />
      </>
    ),
  },
  {
    x: -54, y: "40%", w: 170, ry: 38, rx: 0, rz: -8, depth: 16,
    body: (
      <>
        <div className="fc__row"><b>_row_hash</b></div>
        <code>a91f…7c2e</code>
        <Spark points="0,10 15,16 30,12 45,24 60,20 78,30 100,34" tone="alert" />
      </>
    ),
  },
  {
    x: -37, y: "54%", w: 200, ry: 18, rx: -4, rz: 6, depth: 40,
    body: (
      <>
        <div className="fc__row"><b>DQ checks</b><span className="fc__ok">passed</span></div>
        <Bars values={[60, 72, 55, -24, 80, 66, 90, -14, 76, 84]} />
      </>
    ),
  },
  {
    x: 52, y: "19%", w: 160, ry: -40, rx: 2, rz: 6, depth: 14,
    body: (
      <>
        <div className="fc__row"><b>Snowflake</b></div>
        <code>COPY INTO</code>
        <Bars values={[40, 52, 46, 70, -30, 62, 85]} />
      </>
    ),
  },
  {
    x: 33, y: "57%", w: 190, ry: -26, rx: -6, rz: -4, depth: 30,
    body: (
      <>
        <div className="fc__row"><b>ETL run</b><span>6 / 6 stages</span></div>
        <Spark points="0,30 14,26 28,28 40,18 52,22 66,10 80,14 100,6" />
      </>
    ),
  },
  {
    x: -20, y: "9%", w: 180, ry: 10, rx: 8, rz: 3, depth: 20,
    body: (
      <>
        <div className="fc__row"><b>SELECT</b><span>JOIN</span></div>
        <code>GROUP BY dept</code>
        <Bars values={[35, -20, 50, 64, -26, 58, 78, 44]} />
      </>
    ),
  },
  {
    x: 56, y: "48%", w: 150, ry: -44, rx: 0, rz: 8, depth: 12,
    body: (
      <>
        <div className="fc__row"><b>rejects</b><span className="fc__bad">audit log</span></div>
        <Spark points="0,8 20,14 40,10 60,22 80,26 100,34" tone="alert" />
      </>
    ),
  },
];

// Sixteen cards on two rings that turn around the head.
const orbit = Array.from({ length: 16 }, (_, i) => cards[(i * 3) % cards.length]).filter((c): c is Card => Boolean(c));
const orbitY = [-0.15, 0.11, -0.03, 0.19, 0.03, -0.21, 0.14, -0.09, 0.07, -0.13, 0.21, -0.01, 0.16, -0.06, 0, 0.1];

function Cloud({ layer }: { layer: "back" | "front" }) {
  return (
    <div className={`cloud cloud--${layer}`} aria-hidden="true">
      {orbit.map((c, i) => (
        <div className="fc" key={i}>
          <div className="fc__orbit" style={{ width: c.w, marginLeft: -c.w / 2 }}>
            <div className="fc__shift" style={{ "--i": i } as CSSProperties}>
              <div className="fc__glass" style={{ animationDelay: `${-i * 1.3}s` }}>
                {c.body}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** The opening: portrait with floating data cards, then a pinned scroll story in three steps. */
export function HeroScene({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement | null>(null);
  const num = useRef<HTMLSpanElement | null>(null);
  const stage = useRef<HTMLSpanElement | null>(null);
  const photo = useRef<HTMLImageElement | null>(null);
  const dots = useRef<HTMLCanvasElement | null>(null);
  const ht = useRef<HalftoneState>({ grey: 0, sweep: 0, melt: 0 });
  const paintDots = useRef<() => void>(() => {});

  // The photo builds itself out of dots once the opening screen is gone.
  useEffect(() => {
    if (!ready) return;
    const s = ht.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.sweep = 1;
      paintDots.current();
      return;
    }
    const tl = gsap
      .timeline({ defaults: { onUpdate: () => paintDots.current() } })
      .to(s, { grey: 1, duration: 0.7, ease: "power1.out" })
      .to(s, { sweep: 1, duration: 1.5, ease: "power2.inOut" }, 0.75);
    return () => {
      tl.kill();
    };
  }, [ready]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    setupGsap();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let mx = 0;
    let my = 0;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });

    // dot screen over the photo
    const portrait = el.querySelector<HTMLElement>(".portrait");
    const half = photo.current && dots.current ? createHalftone(dots.current, photo.current) : null;
    paintDots.current = () => {
      const s = ht.current;
      half?.draw(s);
      portrait?.style.setProperty("--cut", `${((sweepFront(s.sweep) + 0.17) * 100).toFixed(1)}%`);
    };

    // cards circling the head
    const clouds = Array.from(el.querySelectorAll<HTMLElement>(".cloud"));
    const front = Array.from(el.querySelectorAll<HTMLElement>(".cloud--front .fc__orbit"));
    const back = Array.from(el.querySelectorAll<HTMLElement>(".cloud--back .fc__orbit"));
    let radius = 300;
    let size = 1;
    let tall = 800;
    let easedX = 0;
    let easedY = 0;
    const turn = (time: number) => {
      if (el.dataset["step"] !== "0") return;
      easedX += (mx - easedX) * 0.06;
      easedY += (my - easedY) * 0.06;
      const extra = window.scrollY * 0.0022 + easedX * 0.5;
      const lens = 1500 * size;
      for (let i = 0; i < front.length; i++) {
        const outer = i % 2 === 1;
        const a = (i >> 1) * (Math.PI / 4) + (outer ? Math.PI / 8 : 0) + time * (outer ? 0.11 : 0.17) + extra;
        const r = radius * (outer ? 1.42 : 1);
        const x = Math.sin(a) * r;
        const z = Math.cos(a) * r;
        const y = (orbitY[i] ?? 0) * tall + x * 0.17 + easedY * z * 0.18;
        const s = lens / (lens - z);
        const near = z >= 0;
        const show = near ? front[i] : back[i];
        const hide = near ? back[i] : front[i];
        if (hide) hide.style.visibility = "hidden";
        if (show) {
          show.style.visibility = "visible";
          show.style.transform = `translate3d(${(x * s).toFixed(1)}px, ${(y * s).toFixed(1)}px, 0) scale(${(s * size).toFixed(3)}) perspective(900px) rotateY(${(Math.sin(a) * 54).toFixed(1)}deg) rotateZ(${i % 3 === 0 ? -5 : i % 3 === 1 ? 4 : 0}deg)`;
        }
      }
    };
    const measure = () => {
      tall = portrait?.offsetHeight ?? 800;
      radius = Math.min(tall * 0.38, el.clientWidth * 0.5);
      size = Math.min(1, Math.max(0.5, tall / 900));
      const top = el.clientHeight - tall * 0.64;
      for (const c of clouds) c.style.top = `${top}px`;
      half?.measure();
      paintDots.current();
      if (reduce) turn(0);
    };
    measure();
    const img = photo.current;
    img?.addEventListener("load", measure);
    window.addEventListener("resize", measure);
    if (!reduce) gsap.ticker.add(turn);

    const ctx = gsap.context(() => {
      const counter = { v: 1000 };
      const stages = profile.pipeline;
      const paint = () => {
        const done = counter.v >= RECORDS;
        if (num.current) num.current.textContent = `~${Math.round(counter.v).toLocaleString("en-US")}${done ? "+" : ""}`;
        const idx = Math.min(stages.length - 1, Math.floor(((counter.v - 1000) / (RECORDS - 1000)) * stages.length));
        const s = stages[idx];
        if (stage.current && s) stage.current.textContent = `Stage ${idx + 1} of ${stages.length} · ${s.title}`;
      };
      paint();

      const tl = gsap.timeline({
        // The story has no clock of its own: its playhead follows scrolling only.
        paused: true,
        defaults: { ease: "none" },
      });

      tl.to(".hero__copy", { autoAlpha: 0, y: -50, duration: 0.7 }, 0)
        .to(".hero__mark", { autoAlpha: 0, y: 70, duration: 0.7 }, 0)
        .to(".dash", { autoAlpha: 0, duration: 0.5 }, 0)
        .to(".fc", { autoAlpha: 0, scale: 2.8, duration: 0.7, ease: "power1.in" }, 0)
        .to(ht.current, { melt: 1, duration: 0.6, onUpdate: () => paintDots.current() }, 0)
        .to(".portrait img", { autoAlpha: 0, duration: 0.4 }, 0.05)
        .to(".portrait__ht", { autoAlpha: 0, duration: 0.6 }, 0.75)
        .to(".portrait img", { autoAlpha: 1, duration: 0.6 }, 0.75)
        .to(".portrait__dots", { autoAlpha: 0, duration: 0.6 }, 0)
        .to(".portrait", { scale: 2.15, xPercent: -34, yPercent: 14, duration: 1.5, ease: "power2.inOut" }, 0)
        .to(".portrait img", { filter: "blur(7px) brightness(0.5) saturate(0.8)", duration: 1.5 }, 0)
        .fromTo(".device", { autoAlpha: 0, yPercent: 40, rotate: 16 }, { autoAlpha: 1, yPercent: 0, rotate: 7, duration: 1, ease: "power2.out" }, 0.6)
        .fromTo(".chip-f", { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, stagger: 0.12, duration: 0.5 }, 1.1)
        .fromTo(".steps", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0.9)
        .fromTo(".step--1", { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 0.9)
        // step 2
        .to(".step--1", { autoAlpha: 0, y: -36, duration: 0.4 }, 3)
        .to(".screen--1", { autoAlpha: 0, duration: 0.4 }, 3)
        .to(".device", { rotate: -5, xPercent: -8, duration: 0.8, ease: "power1.inOut" }, 3)
        .fromTo(".screen--2", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 3.2)
        .fromTo(".step--2", { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 3.3)
        // step 3: the road
        .to(".step--2", { autoAlpha: 0, y: -36, duration: 0.4 }, 5)
        .to([".device", ".chip-f"], { autoAlpha: 0, yPercent: -20, duration: 0.7 }, 5)
        .to(".portrait", { autoAlpha: 0, duration: 0.9 }, 5)
        .fromTo(".road", { autoAlpha: 0, scale: 1.25 }, { autoAlpha: 1, scale: 1.04, duration: 1.3, ease: "power2.out" }, 5)
        .fromTo(".step--3", { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 5.4)
        .fromTo(".earn", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 5.5)
        .fromTo(".road__arc", { "--cut": "100%" }, { "--cut": "0%", duration: 2.7 }, 5.6)
        .to(counter, { v: RECORDS, duration: 2.7, ease: "power2.in", onUpdate: paint }, 5.6)
        .to(".road img", { xPercent: -3, duration: 4.4 }, 5.6)
        .fromTo(".fun", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 7.4)
        // outro
        .to([".steps", ".fun"], { autoAlpha: 0, duration: 0.4 }, 8.5)
        .fromTo(".takeoff", { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.6 }, 8.8)
        .to(".scene__frame", { "--inset": "14px", "--round": "30px", duration: 0.9, ease: "power1.inOut" }, 9)
        .to({}, { duration: 0.5 });

      // Attach only after every slide exists, so restored positions and refreshes
      // always use the full story rather than a still-empty timeline.
      ScrollTrigger.create({
        animation: tl,
        trigger: el,
        start: "top top",
        end: "+=620%",
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const t = self.progress * tl.duration();
          const step = t < 0.9 ? 0 : t < 3.1 ? 1 : t < 5.1 ? 2 : t < 8.5 ? 3 : 4;
          el.dataset["step"] = String(step);
        },
      });
    }, el);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", measure);
      img?.removeEventListener("load", measure);
      gsap.ticker.remove(turn);
      ctx.revert();
    };
  }, []);

  const name = profile.name;
  const recordsProject = projects.find((p) => p.id === "peopleops-data-warehouse-pipeline") ?? projects[0];

  return (
    <section ref={root} id="top" className={`scene ${ready ? "is-ready" : ""}`} data-nav="dark" data-step="0">
      <div className="scene__frame">
        <Cloud layer="back" />
        {/* portrait */}
        <div className="portrait">
          <img ref={photo} src={media.portrait} alt={`Portrait of ${name}`} width={1201} height={1309} fetchPriority="high" decoding="async" />
          <canvas ref={dots} className="portrait__ht" aria-hidden="true" />
          <div className="portrait__dots" aria-hidden="true" />
        </div>
        <div className="scene__vignette" aria-hidden="true" />

        {/* floating data cards */}
        <Cloud layer="front" />

        <svg className="dash" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" y1="100" x2="31" y2="52" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* hero copy */}
        <div className="hero__copy">
          <div className="tape" aria-hidden="true">
            <div className="tape__run">
              {[...profile.words, ...profile.words].map((w, i) => (
                <span key={i}>{w}</span>
              ))}
            </div>
          </div>
          <p className="hero__tag">{profile.tagline}</p>
          <div className="hero__row">
            <p className="hero__sub">
              {profile.role} at {profile.batch.split(" · ")[0]}, {profile.place.split(",")[0]}.
            </p>
            <div className="hero__go">
              <Pill
                href="#contact"
                tone="glass"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget("#contact");
                }}
              >
                Contact
              </Pill>
            </div>
          </div>
        </div>
        <div className="hero__mark">
          <h1 className="wordmark" aria-label={name}>
            {name.split("").map((ch, i) => (
              <span key={i} aria-hidden="true" style={{ "--i": i } as CSSProperties}>
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </h1>
          <div className="hero__cta">
            <Pill
              href="#contact"
              tone="glass"
              size="lg"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#contact");
              }}
            >
              Get in touch
            </Pill>
          </div>
        </div>

        {/* phone-like panel for steps 1 and 2 */}
        <div className="device iphone" aria-hidden="true">
          <span className="iphone__btn iphone__btn--mute" />
          <span className="iphone__btn iphone__btn--up" />
          <span className="iphone__btn iphone__btn--down" />
          <span className="iphone__btn iphone__btn--power" />
          <div className="iphone__chassis">
            <div className="iphone__glass">
              <span className="iphone__sheen" />
              <span className="device__island iphone__island" />
              <div className="device__bar">
                <span>9:41</span>
                <span className="device__status">
                  <svg viewBox="0 0 18 12" aria-hidden="true">
                    <rect x="0" y="7" width="3" height="5" rx="0.6" />
                    <rect x="4.5" y="5" width="3" height="7" rx="0.6" />
                    <rect x="9" y="2.5" width="3" height="9.5" rx="0.6" />
                    <rect x="13.5" y="0" width="3" height="12" rx="0.6" />
                  </svg>
                  5G
                </span>
              </div>
          <div className="screen screen--1">
            <p className="screen__title">Raw files</p>
            <p className="screen__hint">profile before you change anything</p>
            <ul>
              {rawFiles.map((f) => (
                <li key={f}><i /><span>{f}</span><em>profiled</em></li>
              ))}
            </ul>
            <div className="screen__foot">CSV &amp; JSON · raw data</div>
          </div>
          <div className="screen screen--2">
            <p className="screen__title">Pipeline run</p>
            <p className="screen__hint">safe to run again</p>
            <Spark points="0,34 10,30 20,31 32,22 44,26 56,14 68,18 80,8 100,3" />
            <ul>
              {profile.pipeline.map((p) => (
                <li key={p.id}><i className="is-ok" /><span>{p.title}</span><em>{p.sub}</em></li>
              ))}
            </ul>
            <div className="screen__foot">Snowflake · Python · T-SQL</div>
          </div>
          <span className="iphone__home" />
            </div>
          </div>
        </div>
        <div className="chip-f chip-f--a" aria-hidden="true">Snowflake</div>
        <div className="chip-f chip-f--b" aria-hidden="true">Python</div>
        <div className="chip-f chip-f--c" aria-hidden="true">T-SQL</div>

        {/* road scene for step 3 */}
        <div className="road" aria-hidden="true">
          <img src={media.road} alt="" width={1920} height={1088} fetchPriority="low" decoding="async" />
          <svg className="road__arc" viewBox="0 0 1000 600" preserveAspectRatio="none">
            <path d="M-20 470 C 300 470, 640 380, 860 -20" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className="earn">
          <p>The case study references</p>
          <p className="earn__num">
            <span ref={num}>~182,000+</span>
            <small>records</small>
          </p>
          <div className="earn__chip"><i /><span ref={stage}>Stage 6 of 6 · Explain</span></div>
        </div>

        {/* step captions */}
        <div className="steps">
          <ol className="steps__idx" aria-hidden="true">
            <li><span>Step </span>01</li>
            <li><span>Step </span>02</li>
            <li><span>Step </span>03</li>
          </ol>
          {steps.map((s, i) => (
            <div className={`step step--${i + 1}`} key={s.title}>
              <span className="step__tag">Step 0{i + 1}</span>
              <div>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="fun">
          This is where data{" "}
          <br />
          earns trust.
        </p>

        {/* closing bar */}
        <div className="takeoff">
          <p>
            <span aria-hidden="true">↗</span> Have data that needs a careful hand?
          </p>
          <div className="takeoff__links">
            {recordsProject ? (
              <ProjectPill slug={recordsProject.id} tone="glass">
                Read the case study
              </ProjectPill>
            ) : null}
            <Pill href={`mailto:${profile.email}`} tone="glass" icon="up">
              Email {name.split(" ")[0]}
            </Pill>
          </div>
        </div>
      </div>
    </section>
  );
}
