import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "cn";

interface StatCardProps {
  label: string;
  value: string;
  /** e.g. "+12.4%" — omit to hide the trend chip. */
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon: LucideIcon;
}

/**
 * Metric card for dashboard overviews.
 * `trend` is only cosmetic — `change` carries the displayed text.
 */
export function StatCard({
  label,
  value,
  change,
  trend = "neutral",
  icon: Icon,
}: StatCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Icon className="size-4" aria-hidden="true" />
          </div>
        </div>
        <div className="mt-3 flex items-end justify-between gap-3">
          <p className="text-2xl font-bold tracking-tight">{value}</p>
          {change && (
            <span
              className={cn(
                "flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                trend === "up" && "bg-green-500/10 text-green-600 dark:text-green-400",
                trend === "down" && "bg-destructive/10 text-destructive",
                trend === "neutral" && "bg-muted text-muted-foreground"
              )}
            >
              {trend === "up" && <ArrowUpRight className="size-3" aria-hidden="true" />}
              {trend === "down" && <ArrowDownRight className="size-3" aria-hidden="true" />}
              {change}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}