"use client";

import { Search, X } from "lucide-react";

type SearchInputProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder: string;
  clearLabel: string;
};

export function SearchInput({
  id,
  value,
  onChange,
  label,
  placeholder,
  clearLabel,
}: SearchInputProps) {
  return (
    <div className="relative w-full max-w-md">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
      />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") onChange("");
        }}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        className="w-full border border-ink bg-surface py-3 pr-11 pl-10 font-mono text-sm text-foreground shadow-hard-sm placeholder:text-muted focus-visible:outline-offset-4 [&::-webkit-search-cancel-button]:appearance-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label={clearLabel}
          className="absolute top-1/2 right-2 -translate-y-1/2 p-1.5 text-muted hover:text-foreground"
        >
          <X aria-hidden className="size-4" />
        </button>
      )}
    </div>
  );
}
