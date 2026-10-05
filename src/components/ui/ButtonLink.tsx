import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonLinkProps = {
  href: string;
  variant?: "primary" | "secondary";
  download?: boolean;
  children: ReactNode;
};

const variantClassNames = {
  primary: "bg-primary-strong text-background",
  secondary: "bg-surface text-foreground",
};

export function ButtonLink({
  href,
  variant = "primary",
  download,
  children,
}: ButtonLinkProps) {
  const className = cn(
    "inline-flex items-center gap-2 border border-ink px-5 py-3 font-mono text-sm font-medium shadow-hard transition-[translate,box-shadow] duration-150",
    "hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none motion-reduce:transition-none",
    variantClassNames[variant],
  );

  if (download) {
    return (
      <a href={href} download className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
