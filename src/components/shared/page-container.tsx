"use client";

import * as React from "react";
import { cn } from "cn";

interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Restrict content width. Defaults to true. */
  wide?: boolean;
}

/**
 * Scrollable content region for a page, with consistent top spacing.
 * Renders inside the app shell's main area.
 */
export function PageContainer({
  className,
  wide = true,
  ...props
}: PageContainerProps) {
  return React.createElement(
    "div",
    {
      className: cn(
        "flex flex-col gap-6 p-4 lg:p-6",
        wide && "mx-auto w-full max-w-7xl",
        className
      ),
      ...props,
    }
  );
}