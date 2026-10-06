import Link from "next/link";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { fullName } from "@/data/about";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b-[3px] border-double border-ink bg-background">
      <div className="relative mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link
          href="/"
          className="truncate font-display text-lg font-semibold tracking-tight"
        >
          {fullName}
        </Link>
        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden lg:block">
            <NavLinks />
          </div>
          <div className="hidden lg:block">
            <LanguageSwitch />
          </div>
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
