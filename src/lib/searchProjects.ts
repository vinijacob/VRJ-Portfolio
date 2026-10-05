import type { Project } from "@/data/types";
import type { Language } from "@/i18n";
import { localize } from "./localize";

export type NumberedProject = {
  project: Project;
  position: number;
};

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

function searchableText(project: Project, language: Language): string {
  return normalize(
    [
      project.name,
      project.role ? localize(project.role, language) : "",
      localize(project.description, language),
      ...project.stack,
    ].join(" "),
  );
}

export function searchProjects(
  projects: Project[],
  query: string,
  language: Language,
): NumberedProject[] {
  const numbered = projects.map((project, index) => ({
    project,
    position: index + 1,
  }));
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return numbered;

  return numbered.filter(({ project }) => {
    const text = searchableText(project, language);
    return terms.every((term) => text.includes(term));
  });
}
