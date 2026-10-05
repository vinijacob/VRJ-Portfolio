"use client";

import { Badge } from "@/components/ui/Badge";
import { ExternalLink } from "@/components/ui/ExternalLink";
import type { Project } from "@/data/types";
import { useLanguage } from "@/i18n/LanguageProvider";
import { formatPeriod } from "@/lib/formatPeriod";
import { formatPosition } from "@/lib/formatPosition";
import { localize } from "@/lib/localize";

type ProjectCardProps = {
  project: Project;
  position: number;
};

export function ProjectCard({ project, position }: ProjectCardProps) {
  const { language, t } = useLanguage();

  return (
    <article className="grid gap-6 border-b border-border py-10 md:grid-cols-[8rem_1fr_auto] md:gap-10">
      <div className="flex gap-4 font-mono text-xs text-muted md:flex-col md:gap-1">
        <span className="text-primary-strong">{formatPosition(position)}</span>
        <span>
          {formatPeriod(project.start, project.end, t("common.present"))}
        </span>
      </div>

      <div className="space-y-5">
        <div className="space-y-1">
          <h2 className="font-display text-3xl font-semibold tracking-tight">
            {project.name}
          </h2>
          {project.role && (
            <p className="font-display text-lg text-primary-strong italic">
              {localize(project.role, language)}
            </p>
          )}
        </div>
        <p className="max-w-2xl leading-relaxed text-muted">
          {localize(project.description, language)}
        </p>
        {project.stack.length > 0 && (
          <ul aria-label={t("projects.stack")} className="flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <li key={technology}>
                <Badge>{technology}</Badge>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex gap-6 md:flex-col md:items-end md:gap-3">
        <ExternalLink href={project.repoUrl}>
          {t("projects.repository")}
        </ExternalLink>
        {project.demoUrl && (
          <ExternalLink href={project.demoUrl}>
            {t("projects.demo")}
          </ExternalLink>
        )}
      </div>
    </article>
  );
}
