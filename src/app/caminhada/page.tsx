import type { Metadata } from "next";
import { Timeline } from "@/components/sections/Timeline";
import { PageHeading } from "@/components/ui/PageHeading";
import pt from "@/i18n/pt.json";

export const metadata: Metadata = {
  title: pt.nav.journey,
};

export default function JourneyPage() {
  return (
    <>
      <PageHeading titleKey="nav.journey" subtitleKey="journey.subtitle" />
      <Timeline />
    </>
  );
}
