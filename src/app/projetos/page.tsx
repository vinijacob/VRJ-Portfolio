import type { Metadata } from "next";
import { ProjectList } from "@/components/sections/ProjectList";
import { PageHeading } from "@/components/ui/PageHeading";
import pt from "@/i18n/pt.json";

export const metadata: Metadata = {
  title: pt.nav.projects,
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeading titleKey="nav.projects" subtitleKey="projects.subtitle" />
      <ProjectList />
    </>
  );
}
