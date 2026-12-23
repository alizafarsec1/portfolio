import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let done = false;

/**
 * Connects the scroll plugin to the animation library. Call it at the start of every
 * effect that animates: the published build drops setup written at the top of this file,
 * which left the published site on an error page.
 */
export function setupGsap() {
  if (done) return;
  done = true;
  gsap.registerPlugin(ScrollTrigger);
  // Phone address bars resize the window while scrolling; re-measuring then makes the page jump.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };
