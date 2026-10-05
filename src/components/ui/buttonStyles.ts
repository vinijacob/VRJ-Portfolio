import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary";

const variantClassNames: Record<ButtonVariant, string> = {
  primary: "bg-primary-strong text-background",
  secondary: "bg-surface text-foreground",
};

export function buttonClassName(variant: ButtonVariant): string {
  return cn(
    "inline-flex items-center gap-2 border border-ink px-5 py-3 font-mono text-sm font-medium shadow-hard transition-[translate,box-shadow] duration-150",
    "hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none motion-reduce:transition-none",
    variantClassNames[variant],
  );
}
