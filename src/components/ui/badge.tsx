import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border border-transparent px-2.5 py-1 text-[11px] font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-brand-light text-[#8a6d00]",
        secondary: "bg-black/5 text-ink-soft dark:bg-white/10",
        success: "bg-success/10 text-success",
        warning: "bg-orange/15 text-[#b96a1f]",
        destructive: "bg-danger/10 text-danger",
        info: "bg-teal/10 text-teal",
        purple: "bg-[#7C6BFF]/10 text-[#7C6BFF]",
        outline: "border-line text-ink-soft",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

type StatusVariant =
  | "default"
  | "secondary"
  | "success"
  | "warning"
  | "destructive"
  | "info"
  | "purple"
  | "outline";

export function statusVariant(status: string): StatusVariant {
  switch (status.toLowerCase()) {
    case "paid":
    case "active":
    case "in-stock":
    case "completed":
      return "success";
    case "pending":
    case "low-stock":
    case "invited":
      return "warning";
    case "overdue":
    case "out-of-stock":
    case "suspended":
    case "failed":
      return "destructive";
    case "refunded":
      return "purple";
    default:
      return "secondary";
  }
}

export { Badge, badgeVariants };
