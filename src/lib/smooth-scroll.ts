import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function getLenis() {
  return lenis;
}

export function scrollToTarget(selector: string) {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return;
  // A pinned scene's rectangle follows the viewport, not the document start.
  // Going to its element can leave the visitor at the end of the story.
  const target = selector === "#top" ? 0 : el;
  if (lenis) lenis.scrollTo(target, { duration: 1.6 });
  else if (target === 0) window.scrollTo({ top: 0, behavior: "smooth" });
  else el.scrollIntoView({ behavior: "smooth" });
}
