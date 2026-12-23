import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import { CURTAIN_EVENT, type CurtainGo } from "@/lib/curtain";
import { LogoMark } from "./Bits";

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
const paint = () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

/** Rises over the page, swaps the page underneath, then lifts away. */
export function Curtain() {
  const [go, setGo] = useState<CurtainGo | null>(null);
  const [phase, setPhase] = useState<"ready" | "in" | "out">("ready");
  const busy = useRef(false);

  useEffect(() => {
    const on = async (e: Event) => {
      const detail = (e as CustomEvent<CurtainGo>).detail;
      if (busy.current) return;
      busy.current = true;
      setPhase("ready");
      setGo(detail);
      await paint();
      setPhase("in");
      await wait(1150);
      try {
        await detail.run();
      } catch (err) {
        console.error(err);
      }
      await wait(350);
      setPhase("out");
      await wait(950);
      setGo(null);
      setPhase("ready");
      busy.current = false;
    };
    window.addEventListener(CURTAIN_EVENT, on);
    return () => window.removeEventListener(CURTAIN_EVENT, on);
  }, []);

  if (!go) return null;
  let index = 0;
  return (
    <div className={`curtain curtain--${phase}`} role="status" aria-label={`Opening ${go.label}`}>
      <div className="curtain__in" aria-hidden="true">
        <p className="curtain__kicker">
          <LogoMark /> {go.kicker}
        </p>
        <p className="curtain__title">
          {go.label.split(" ").map((w, i) => (
            <Fragment key={i}>
              <span className="curtain__w">
                <span style={{ "--i": index++ } as CSSProperties}>{w}</span>
              </span>{" "}
            </Fragment>
          ))}
        </p>
        <div className="curtain__bar"><i /></div>
      </div>
    </div>
  );
}
