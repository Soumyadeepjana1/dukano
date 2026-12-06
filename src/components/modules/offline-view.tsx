"use client";

import * as React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  HardDrive,
  RefreshCw,
  ShieldCheck,
  Wifi,
  WifiOff,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { syncQueue as seedQueue } from "@/lib/advanced-data";
import { cn } from "@/lib/utils";

type QueueItem = (typeof seedQueue)[number];

const features = [
  { title: "Local-first database", desc: "Every action is saved locally first." },
  { title: "Idempotent sync", desc: "Duplicate transactions are prevented." },
  { title: "Exponential backoff", desc: "Retries back off automatically." },
  { title: "Conflict detection", desc: "Divergent edits are surfaced, not overwritten." },
  { title: "Backup verification", desc: "Backups are validated before relying on them." },
  { title: "Interrupted-sync recovery", desc: "Sync resumes safely after interruption." },
];

export function OfflineView() {
  const [online, setOnline] = React.useState(true);
  const [queue, setQueue] = React.useState<QueueItem[]>(seedQueue);

  const pending = queue.filter((item) => item.status !== "Synced").length;

  function retry(id: string) {
    setQueue((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, status: "Synced", attempts: item.attempts + 1 }
          : item,
      ),
    );
  }

  return (
    <PageContainer>
      <PageHeader
        title="Offline Reliability"
        description="Your shop keeps running even without internet."
        breadcrumb="Platform / Offline"
        actions={
          <Badge variant={online ? "success" : "warning"}>
            {online ? (
              <>
                <Wifi className="h-3 w-3" /> Online
              </>
            ) : (
              <>
                <WifiOff className="h-3 w-3" /> Offline mode
              </>
            )}
          </Badge>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Pending operations"
          value={String(pending)}
          hint="in local queue"
          icon={RefreshCw}
          tone={pending > 0 ? "orange" : "success"}
        />
        <StatCard
          title="Synced today"
          value="1,284"
          change={4.2}
          hint="operations"
          icon={CheckCircle2}
          tone="success"
        />
        <StatCard
          title="Conflicts"
          value="0"
          hint="none detected"
          icon={AlertTriangle}
          tone="teal"
        />
        <StatCard
          title="Storage used"
          value="42 MB"
          hint="of 512 MB local"
          icon={HardDrive}
          tone="brand"
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Sync queue</CardTitle>
              <CardDescription>Local operations awaiting sync</CardDescription>
            </div>
            <Badge variant="secondary">{queue.length} items</Badge>
          </CardHeader>
          <CardContent className="space-y-2">
            {queue.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-sm border border-line bg-canvas p-2.5"
              >
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-sm",
                    item.status === "Synced"
                      ? "bg-success/10 text-success"
                      : item.status === "Retrying"
                        ? "bg-orange/15 text-[#b96a1f]"
                        : "bg-brand-light text-[#8a6d00]",
                  )}
                >
                  {item.status === "Synced" ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <RefreshCw className="h-4 w-4" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-semibold text-ink">
                    {item.operation}
                  </p>
                  <p className="text-[10px] text-ink-soft">
                    {item.status} · {item.attempts} attempts · {item.time}
                  </p>
                </div>
                {item.status !== "Synced" ? (
                  <Button size="sm" variant="outline" onClick={() => retry(item.id)}>
                    Retry
                  </Button>
                ) : (
                  <Badge variant="success">Synced</Badge>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Connection</CardTitle>
              <CardDescription>Simulate network conditions</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between rounded-sm border border-line p-3">
              <div>
                <p className="text-[13px] font-semibold text-ink">
                  Simulate offline
                </p>
                <p className="text-[11px] text-ink-soft">
                  Test the app without internet.
                </p>
              </div>
              <Switch
                checked={!online}
                onCheckedChange={(checked) => setOnline(!checked)}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Local storage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-1 flex items-center justify-between text-[12px]">
                <span className="text-ink-soft">42 MB used</span>
                <span className="font-semibold text-ink">8%</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                <div className="h-full w-[8%] rounded-full bg-brand" />
              </div>
              <p className="mt-2 text-[11px] text-ink-soft">
                Plenty of space for offline transactions.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title} className="p-3.5">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              <div>
                <p className="text-[12px] font-bold text-ink">{feature.title}</p>
                <p className="text-[11px] text-ink-soft">{feature.desc}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-4">
        <CardContent className="flex items-center gap-2 p-4 text-[12px] text-ink-soft">
          <Database className="h-4 w-4 shrink-0" />
          Locally saved transactions are never silently discarded — they stay in
          the queue until successfully synchronised.
        </CardContent>
      </Card>
    </PageContainer>
  );
}
