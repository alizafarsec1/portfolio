import site from "./site.json";
import { projects, type Project } from "./projects";
import { badges, type Badge } from "./badges";

export type { Project, Badge };

export const profile = site;
export { projects, badges };

/** Pictures taken from the live site, served locally so every scene keeps its file. */
export const media = {
  portrait: "/media/ali-portrait.webp",
  road: "/media/road-scene.webp",
  lake: "/media/lake-scene.webp",
  resume: "/resume/Ali_Zafar_Resume.pdf",
};

/** Pass-through. Project and badge images already live under public/. */
export function picture(src: string): string {
  return src;
}

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.id === slug);
}

export function badgeById(id: string): Badge | undefined {
  return badges.find((b) => b.id === id);
}
