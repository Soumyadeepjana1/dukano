"use client";

import * as React from "react";
import { Clock, Puzzle, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { plugins as seedPlugins, type Plugin } from "@/lib/advanced-data";
import { cn } from "@/lib/utils";

type Filter = "all" | "enabled" | "ready" | "pending";

export function PluginsView() {
  const [items, setItems] = React.useState<Plugin[]>(seedPlugins);
  const [filter, setFilter] = React.useState<Filter>("all");

  const filtered = items.filter((plugin) => {
    if (filter === "enabled") return plugin.enabled;
    if (filter === "ready") return plugin.ready;
    if (filter === "pending") return !plugin.ready;
    return true;
  });

  function toggle(id: string, enabled: boolean) {
    setItems((current) =>
      current.map((plugin) =>
        plugin.id === id ? { ...plugin, enabled } : plugin,
      ),
    );
  }

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All modules" },
    { id: "enabled", label: "Enabled" },
    { id: "ready", label: "Ready" },
    { id: "pending", label: "Validation pending" },
  ];

  return (
    <PageContainer>
      <PageHeader
        title="Industry Plugins"
        description="Enable the modules that match your type of business."
        breadcrumb="Platform / Plugins"
        actions={<Badge variant="secondary">{items.length} modules</Badge>}
      />

      <div className="mb-4 flex gap-1.5 overflow-x-auto">
        {filters.map((option) => (
          <button
            key={option.id}
            onClick={() => setFilter(option.id)}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-2 text-[12px] font-semibold transition-colors",
              filter === option.id
                ? "border-brand bg-brand-light text-[#8a6d00]"
                : "border-line bg-surface text-ink-soft hover:border-brand/50",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((plugin) => (
          <Card
            key={plugin.id}
            className={cn(
              "p-4 transition-all",
              plugin.enabled ? "border-brand" : "border-line",
            )}
          >
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-canvas text-2xl">
                {plugin.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-bold text-ink">
                  {plugin.name}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-ink-soft">
                  {plugin.description}
                </p>
              </div>
              <Switch
                checked={plugin.enabled}
                disabled={!plugin.ready}
                onCheckedChange={(checked) => toggle(plugin.id, checked)}
              />
            </div>

            <div className="mt-3 flex items-center justify-between">
              {plugin.ready ? (
                <Badge variant="success">
                  <ShieldCheck className="h-3 w-3" /> Ready
                </Badge>
              ) : (
                <Badge variant="warning">
                  <Clock className="h-3 w-3" /> Validation pending
                </Badge>
              )}
              <Badge variant={plugin.enabled ? "default" : "secondary"}>
                {plugin.enabled ? "Enabled" : "Disabled"}
              </Badge>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-4 p-4">
        <p className="flex items-start gap-2 text-[12px] text-ink-soft">
          <Puzzle className="mt-0.5 h-4 w-4 shrink-0" />
          Regulated industry modules (such as pharmacy) stay disabled until
          validated against applicable laws and regulations.
        </p>
      </Card>
    </PageContainer>
  );
}
