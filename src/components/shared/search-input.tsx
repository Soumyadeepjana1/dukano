import { Search } from "lucide-react";

import { cn } from "@/lib/utils";

export type SearchInputProps = {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  inputClassName?: string;
  "aria-label"?: string;
};

export function SearchInput({
  placeholder = "Search...",
  value,
  onChange,
  className,
  inputClassName,
  ...props
}: SearchInputProps) {
  return (
    <div className={cn("relative w-full", className)}>
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        aria-label={props["aria-label"] ?? placeholder}
        className={cn(
          "h-11 w-full rounded-md border border-line bg-surface pl-10 pr-3.5 text-sm text-ink shadow-sm transition-colors placeholder:text-ink-soft/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70",
          inputClassName,
        )}
      />
    </div>
  );
}
