import { useEffect, useRef, useState, type CSSProperties } from "react";
import { profile } from "@/data/content";
import { LogoMark } from "./Bits";

// Counts up once per visit; coming back from a case study skips it.
let played = false;

/** Opening screen: counts to 100, then lifts away and lets the page animate in. */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const [fly, setFly] = useState<string | null>(null);
  const tag = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (played) {
      setGone(true);
      onDone();
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = reduce ? 200 : 1900;
    const start = performance.now();
    let raf = 0;
    let t1 = 0;
    let t2 = 0;
    const run = (now: number) => {
      const t = Math.min(1, (now - start) / total);
      setPct(Math.round(100 * (1 - Math.pow(1 - t, 2.2))));
      if (t < 1) {
        raf = requestAnimationFrame(run);
      } else {
        t1 = window.setTimeout(() => {
          played = true;
          // carry the opening line to where it sits on the page
          const from = tag.current;
          const to = document.querySelector<HTMLElement>(".hero__tag");
          const box = to?.offsetParent instanceof HTMLElement ? to.offsetParent : null;
          if (from && to && box && !reduce) {
            const a = from.getBoundingClientRect();
            const k = parseFloat(getComputedStyle(to).fontSize) / parseFloat(getComputedStyle(from).fontSize);
            setFly(`translate(${box.offsetLeft + to.offsetLeft - a.left}px, ${box.offsetTop + to.offsetTop - a.top}px) scale(${k})`);
          }
          setLeaving(true);
          onDone();
        }, 250);
        t2 = window.setTimeout(() => setGone(true), 1750);
      }
    };
    raf = requestAnimationFrame(run);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);

  if (gone) return null;
  const [first = "", ...rest] = profile.tagline.split(" data ");
  return (
    <div className={`preloader ${leaving ? "is-leaving" : ""}`} role="status" aria-label={`Loading ${pct}%`}>
      <p ref={tag} className="preloader__tag" style={fly ? ({ transform: fly } as CSSProperties) : undefined}>
        {first}{" "}
        <br />
        data {rest.join(" data ")}
      </p>
      <div className="preloader__mark">
        <svg viewBox="0 0 100 100" className="preloader__ring" aria-hidden="true">
          <rect x="2" y="2" width="96" height="96" rx="34" pathLength={100} style={{ strokeDashoffset: 100 - pct }} />
        </svg>
        <LogoMark className="preloader__logo" />
      </div>
      <p className="preloader__name">{profile.name}</p>
      <p className="preloader__pct">{pct}%</p>
    </div>
  );
}
