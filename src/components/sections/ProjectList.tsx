"use client";

import { ExternalLink } from "@/components/ui/ExternalLink";
import { githubProfileUrl } from "@/data/contacts";
import { projects } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageProvider";
import { ProjectCard } from "./ProjectCard";

export function ProjectList() {
  const { t } = useLanguage();

  return (
    <section>
      <ol>
        {projects.map((project, index) => (
          <li key={project.id}>
            <ProjectCard project={project} position={index + 1} />
          </li>
        ))}
      </ol>
      <p className="pt-10">
        <ExternalLink href={githubProfileUrl}>
          {t("projects.moreOnGithub")}
        </ExternalLink>
      </p>
    </section>
  );
}
