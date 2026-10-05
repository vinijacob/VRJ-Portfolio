import Link from "next/link";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { fullName } from "@/data/about";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-ink bg-background">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-4">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight"
        >
          {fullName}
        </Link>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <NavLinks />
          <div className="flex items-center gap-2">
            <LanguageSwitch />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
