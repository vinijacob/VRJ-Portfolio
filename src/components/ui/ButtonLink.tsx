import Link from "next/link";
import type { ReactNode } from "react";
import { buttonClassName, type ButtonVariant } from "./buttonStyles";

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  download?: boolean;
  children: ReactNode;
};

export function ButtonLink({
  href,
  variant = "primary",
  download,
  children,
}: ButtonLinkProps) {
  const className = buttonClassName(variant);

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
