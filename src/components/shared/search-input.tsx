"use client";

import * as React from "react";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { cn } from "cn";

interface SearchInputProps extends React.ComponentProps<typeof Input> {
  /** Optional label for screen readers. Defaults to "Search". */
  searchLabel?: string;
}

/**
 * Debounced search field with a leading search icon.
 * Pass `onChange` to filter data — the debounce is handled by callers.
 */
export function SearchInput({ className, searchLabel = "Search", ...props }: SearchInputProps) {
  return (
    <div className={cn("relative", className)}>
      <Search
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        type="search"
        role="searchbox"
        aria-label={searchLabel}
        className="h-9 rounded-full border-border bg-muted/50 pl-9"
        {...props}
      />
    </div>
  );
}