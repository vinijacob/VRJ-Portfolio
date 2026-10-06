import type { Metadata } from "next";
import { CookiePolicy } from "@/components/sections/CookiePolicy";
import { PageHeading } from "@/components/ui/PageHeading";
import pt from "@/i18n/pt.json";

export const metadata: Metadata = {
  title: pt.cookies.policyTitle,
};

export default function CookiePolicyPage() {
  return (
    <>
      <PageHeading
        titleKey="cookies.policyTitle"
        subtitleKey="cookies.policySubtitle"
      />
      <CookiePolicy />
    </>
  );
}
