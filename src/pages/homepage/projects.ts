import { useMemo } from "react";

import { useCopy } from "../../hooks";
import type { I18nResources } from "../../i18n/keys";

/** A project's URL slug; each one has its text under `projects.<slug>` in works.json. */
export type ProjectSlug = keyof I18nResources["works"]["projects"];

/** Project status; the visible label lives under `status.<status>` in works.json. */
export type ProjectStatus = "finished" | "inProgress";

/** Structural project data. All visitor-facing text lives in works.json. */
export type Project = {
  id: number;
  slug: ProjectSlug;
  image: string;
  year: string;
  status: ProjectStatus;
  stack: string[];
  /** Source code link — TODO: fill in the real repository URLs. */
  codeUrl?: string;
};

/** A project's translated text, read from works.json. */
export type ProjectCopy = {
  name: string;
  description: string;
  /** One-line summary shown under the title on the project page. */
  tagline: string;
  role: string;
  /** Longer write-up, one entry per paragraph. */
  overview: string[];
  highlights: string[];
};

/** A project together with its translated text. */
export type ProjectWithCopy = Project & ProjectCopy;

export const PROJECTS: Project[] = [
  {
    id: 1,
    slug: "lonely-knight",
    image: "/projects/LonelyKnight.webp",
    year: "2024",
    status: "finished",
    stack: ["C++"]
  },
  {
    id: 2,
    slug: "next-match",
    image: "/projects/NextMatch.webp",
    year: "2024",
    status: "finished",
    stack: ["Django", "React", "PostgreSQL", "ScrapingDog API"]
  },
  {
    id: 3,
    slug: "scripted",
    image: "/projects/Scripted.webp",
    year: "2025",
    status: "inProgress",
    stack: ["Django", "React", "PostgreSQL"]
  },
  {
    id: 4,
    slug: "aurora",
    image: "/projects/Aurora.webp",
    year: "2024",
    status: "finished",
    stack: ["Linux", "Bash", "Python"]
  }
];

/**
 * Finds a project by its URL slug.
 * @param slug - The slug from the URL.
 * @returns The matching project, if any.
 */
export const findProject = (slug: string | undefined): Project | undefined =>
  PROJECTS.find((project) => project.slug === slug);

/**
 * Every project merged with its text in the active language, in display order.
 * @returns The projects with their copy.
 */
export function useProjects(): ProjectWithCopy[] {
  const copy = useCopy("works");
  return useMemo(
    () => PROJECTS.map((project) => ({ ...project, ...copy.projects[project.slug] })),
    [copy]
  );
}
