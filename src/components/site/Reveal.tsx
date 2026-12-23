import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, seen };
}

/** Text that rises into place word by word when it scrolls into view. */
export function Words({
  text,
  as: Tag = "p",
  className = "",
  delay = 0,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
}) {
  const { ref, seen } = useInView<HTMLElement>();
  const lines = text.split("\n");
  let index = 0;
  return (
    <Tag ref={ref} className={`words ${seen ? "is-in" : ""} ${className}`} aria-label={text.replace(/\n/g, " ")}>
      {lines.map((line, li) => (
        <span className="words__line" key={li} aria-hidden="true">
          {line.split(" ").map((word, wi) => {
            const style = { "--d": `${delay + index++ * 45}ms` } as CSSProperties;
            return (
              <span className="words__w" key={wi}>
                <span style={style}>{word}</span>{" "}
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

/** A block that fades up when it scrolls into view. */
export function Rise({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
}) {
  const { ref, seen } = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={`rise ${seen ? "is-in" : ""} ${className}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/** A number that counts up once it is on screen. */
export function CountUp({ value }: { value: string }) {
  const { ref, seen } = useInView<HTMLSpanElement>();
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? (match[2] ?? "") : "";
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!seen || target === null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const run = (now: number) => {
      const t = Math.min(1, (now - start) / 1600);
      setShown(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(run);
    };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [seen, target]);
  return (
    <span ref={ref} aria-label={value}>
      {target === null ? value : `${shown}${suffix}`}
    </span>
  );
}
