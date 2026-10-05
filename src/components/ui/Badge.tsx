import type { ReactNode } from "react";

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block border border-border bg-surface px-2 py-1 font-mono text-xs text-foreground">
      {children}
    </span>
  );
}
