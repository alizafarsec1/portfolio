/** A full-screen cover that plays while the site moves from one page to another. */
export type CurtainGo = {
  kicker: string;
  label: string;
  run: () => Promise<unknown> | unknown;
};

export const CURTAIN_EVENT = "site:curtain";

export function playCurtain(go: CurtainGo) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    void go.run();
    return;
  }
  window.dispatchEvent(new CustomEvent<CurtainGo>(CURTAIN_EVENT, { detail: go }));
}
