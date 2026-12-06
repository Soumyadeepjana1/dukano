import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Tone = "brand" | "teal" | "success" | "orange" | "danger" | "purple";

const toneStyles: Record<Tone, { icon: string; ring: string }> = {
  brand: { icon: "bg-brand-light text-[#8a6d00]", ring: "ring-brand/20" },
  teal: { icon: "bg-teal/10 text-teal", ring: "ring-teal/20" },
  success: { icon: "bg-success/10 text-success", ring: "ring-success/20" },
  orange: { icon: "bg-orange/15 text-[#b96a1f]", ring: "ring-orange/20" },
  danger: { icon: "bg-danger/10 text-danger", ring: "ring-danger/20" },
  purple: { icon: "bg-[#7C6BFF]/10 text-[#7C6BFF]", ring: "ring-[#7C6BFF]/20" },
};

export type StatCardProps = {
  title: string;
  value: string;
  hint?: string;
  change?: number;
  icon: LucideIcon;
  tone?: Tone;
  className?: string;
};

export function StatCard({
  title,
  value,
  hint,
  change,
  icon: Icon,
  tone = "brand",
  className,
}: StatCardProps) {
  const styles = toneStyles[tone];
  const positive = (change ?? 0) >= 0;

  return (
    <Card
      className={cn(
        "group relative overflow-hidden p-5 transition-transform hover:-translate-y-0.5",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[12px] font-semibold uppercase tracking-wide text-ink-soft">
            {title}
          </p>
          <p className="mt-2 truncate text-[26px] font-extrabold leading-none tracking-tight text-ink">
            {value}
          </p>
        </div>
        <span
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-md ring-4",
            styles.icon,
            styles.ring,
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2 text-[12px]">
        {typeof change === "number" ? (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-semibold",
              positive
                ? "bg-success/10 text-success"
                : "bg-danger/10 text-danger",
            )}
          >
            {positive ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )}
            {Math.abs(change)}%
          </span>
        ) : null}
        {hint ? <span className="truncate text-ink-soft">{hint}</span> : null}
      </div>
    </Card>
  );
}
