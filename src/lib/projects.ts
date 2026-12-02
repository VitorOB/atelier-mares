import { projects, type Project } from "../content/siteConfig";

export const projectBySlug = (slug: string | undefined): Project | undefined => projects.find((p) => p.slug === slug);

/** Próximo projeto da lista (volta ao primeiro no fim). */
export function nextProject(project: Project): Project {
  const i = projects.indexOf(project);
  return projects[(i + 1) % projects.length];
}

export const isLandscape = (photo: { width: number; height: number }) => photo.width / photo.height > 1.2;
