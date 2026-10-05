"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SearchInput } from "@/components/ui/SearchInput";
import { githubProfileUrl } from "@/data/contacts";
import { projects } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageProvider";
import { searchProjects } from "@/lib/searchProjects";
import { ProjectCard } from "./ProjectCard";

const INITIAL_VISIBLE_PROJECTS = 5;
const PROJECT_LIST_ID = "project-list";

export function ProjectList() {
  const { language, t } = useLanguage();
  const [query, setQuery] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const isSearching = query.trim() !== "";
  const matches = searchProjects(projects, query, language);
  const hasHiddenProjects =
    !isSearching && matches.length > INITIAL_VISIBLE_PROJECTS;
  const visibleProjects =
    hasHiddenProjects && !isExpanded
      ? matches.slice(0, INITIAL_VISIBLE_PROJECTS)
      : matches;
  const resultsLabel =
    matches.length === 1
      ? t("projects.resultsOne")
      : t("projects.resultsMany").replace("{count}", String(matches.length));

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-8">
        <SearchInput
          id="project-search"
          value={query}
          onChange={setQuery}
          label={t("projects.searchLabel")}
          placeholder={t("projects.searchPlaceholder")}
          clearLabel={t("projects.clearSearch")}
        />
        <p aria-live="polite" className="font-mono text-xs text-muted">
          {isSearching ? resultsLabel : ""}
        </p>
      </div>

      <ol id={PROJECT_LIST_ID} className="border-t border-border">
        {visibleProjects.map(({ project, position }) => (
          <li key={project.id}>
            <ProjectCard project={project} position={position} />
          </li>
        ))}
      </ol>

      {matches.length === 0 && (
        <p className="border-b border-border py-10 text-muted">
          {t("projects.noResults")}
        </p>
      )}

      {hasHiddenProjects && (
        <div className="pt-10">
          <Button
            variant="secondary"
            onClick={() => setIsExpanded((expanded) => !expanded)}
            aria-expanded={isExpanded}
            aria-controls={PROJECT_LIST_ID}
          >
            {isExpanded ? t("projects.showLess") : t("projects.showMore")}
            {isExpanded ? (
              <ChevronUp aria-hidden className="size-4" />
            ) : (
              <ChevronDown aria-hidden className="size-4" />
            )}
          </Button>
        </div>
      )}

      <p className="pt-10">
        <ExternalLink href={githubProfileUrl}>
          {t("projects.moreOnGithub")}
        </ExternalLink>
      </p>
    </section>
  );
}
