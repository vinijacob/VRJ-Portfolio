import type { Metadata } from "next";
import { ContactList } from "@/components/sections/ContactList";
import { PageHeading } from "@/components/ui/PageHeading";
import pt from "@/i18n/pt.json";

export const metadata: Metadata = {
  title: pt.nav.contact,
};

export default function ContactPage() {
  return (
    <>
      <PageHeading titleKey="nav.contact" subtitleKey="contact.subtitle" />
      <ContactList />
    </>
  );
}
