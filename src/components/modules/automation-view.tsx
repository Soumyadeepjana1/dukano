"use client";

import * as React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Plus,
  Play,
  Trash2,
  Workflow,
  Zap,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import {
  automationLogs,
  automationRules,
  type AutomationLog,
  type AutomationRule,
} from "@/lib/advanced-data";
import { cn } from "@/lib/utils";

const triggers = [
  "Stock level changes",
  "Daily at 10:00 AM",
  "Every day at 9:00 PM",
  "Expense recorded",
  "Invoice becomes overdue",
  "3 days before supplier payment",
  "Every Monday at 8:00 AM",
];

const actions = [
  "Create low-stock alert and notify owner",
  "Notify owner with customer list",
  "Send sales and profit summary",
  "Create reorder draft",
  "Flag unusual expense for review",
  "Generate weekly business report",
  "Send supplier payment reminder",
];

const emptyForm = {
  name: "",
  trigger: triggers[0],
  condition: "",
  action: actions[0],
};

const logColumns: DataTableColumn<AutomationLog>[] = [
  {
    key: "rule",
    header: "Rule",
    render: (row) => <span className="font-semibold text-ink">{row.rule}</span>,
  },
  {
    key: "detail",
    header: "Detail",
    render: (row) => <span className="text-ink-soft">{row.detail}</span>,
  },
  {
    key: "time",
    header: "Time",
    align: "right",
    render: (row) => <span className="text-ink-soft">{row.time}</span>,
  },
  {
    key: "status",
    header: "Status",
    align: "right",
    render: (row) => (
      <Badge
        variant={
          row.status === "Success"
            ? "success"
            : row.status === "Failed"
              ? "destructive"
              : "warning"
        }
      >
        {row.status}
      </Badge>
    ),
  },
];

export function AutomationView() {
  const [rules, setRules] = React.useState<AutomationRule[]>(automationRules);
  const [logs, setLogs] = React.useState<AutomationLog[]>(automationLogs);
  const [open, setOpen] = React.useState(false);
  const [form, setForm] = React.useState(emptyForm);

  const activeCount = rules.filter((rule) => rule.enabled).length;
  const pending = logs.filter((log) => log.status === "Pending approval").length;
  const failed = logs.filter((log) => log.status === "Failed").length;
  const totalRuns = rules.reduce((sum, rule) => sum + rule.runs, 0);

  function toggleRule(id: string, enabled: boolean) {
    setRules((current) =>
      current.map((rule) => (rule.id === id ? { ...rule, enabled } : rule)),
    );
  }

  function deleteRule(id: string) {
    setRules((current) => current.filter((rule) => rule.id !== id));
  }

  function createRule(event: React.FormEvent) {
    event.preventDefault();
    const newRule: AutomationRule = {
      id: `ar-${Date.now()}`,
      name: form.name,
      trigger: form.trigger,
      condition: form.condition || "Always",
      action: form.action,
      enabled: true,
      lastRun: "Never",
      runs: 0,
    };
    setRules((current) => [newRule, ...current]);
    setForm(emptyForm);
    setOpen(false);
  }

  function approveLog(id: string) {
    setLogs((current) =>
      current.map((log) =>
        log.id === id ? { ...log, status: "Success" } : log,
      ),
    );
  }

  return (
    <PageContainer>
      <PageHeader
        title="Automation Engine"
        description="Build IF → THEN rules that keep your business running itself."
        breadcrumb="Intelligence / Automation"
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus /> New rule
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Active rules"
          value={String(activeCount)}
          hint={`${rules.length} total`}
          icon={Workflow}
          tone="brand"
        />
        <StatCard
          title="Automation runs"
          value={totalRuns.toLocaleString("en-IN")}
          hint="all time"
          icon={Zap}
          tone="teal"
        />
        <StatCard
          title="Pending approval"
          value={String(pending)}
          hint="needs your review"
          icon={Clock}
          tone="orange"
        />
        <StatCard
          title="Failed runs"
          value={String(failed)}
          hint="check failure logs"
          icon={AlertTriangle}
          tone="danger"
        />
      </div>

      {pending > 0 ? (
        <Card className="mt-4 border-orange/40 bg-orange/5">
          <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-orange/15 text-[#b96a1f]">
                <AlertTriangle className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[13px] font-bold text-ink">
                  Sensitive action needs approval
                </p>
                <p className="text-[12px] text-ink-soft">
                  Electricity expense is 42% above average. Review before it is
                  recorded.
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setLogs((current) =>
                    current.filter((log) => log.status !== "Pending approval"),
                  )
                }
              >
                Dismiss
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  const target = logs.find(
                    (log) => log.status === "Pending approval",
                  );
                  if (target) approveLog(target.id);
                }}
              >
                <CheckCircle2 className="h-3.5 w-3.5" /> Approve
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : null}

      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {rules.map((rule) => (
          <Card key={rule.id} className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-[14px] font-bold text-ink">
                  {rule.name}
                </p>
                <p className="text-[11px] text-ink-soft">
                  Ran {rule.runs} times · {rule.lastRun}
                </p>
              </div>
              <Switch
                checked={rule.enabled}
                onCheckedChange={(checked) => toggleRule(rule.id, checked)}
              />
            </div>

            <div className="mt-3 space-y-1.5 rounded-sm bg-canvas p-2.5 text-[11px]">
              <p className="flex gap-1.5">
                <span className="font-bold text-[#8a6d00]">IF</span>
                <span className="text-ink-soft">{rule.trigger}</span>
              </p>
              <p className="flex gap-1.5">
                <span className="font-bold text-teal">AND</span>
                <span className="text-ink-soft">{rule.condition}</span>
              </p>
              <p className="flex gap-1.5">
                <span className="font-bold text-success">THEN</span>
                <span className="text-ink-soft">{rule.action}</span>
              </p>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <Badge variant={rule.enabled ? "success" : "secondary"}>
                {rule.enabled ? "Enabled" : "Disabled"}
              </Badge>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" aria-label="Run now">
                  <Play className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Delete rule"
                  onClick={() => deleteRule(rule.id)}
                >
                  <Trash2 className="h-4 w-4 text-danger" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Automation history</CardTitle>
          <CardDescription>Recent runs and failure logs</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <DataTable
            columns={logColumns}
            data={logs}
            getRowKey={(row) => row.id}
            className="rounded-none border-x-0 border-b-0 shadow-none"
          />
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create automation rule</DialogTitle>
            <DialogDescription>
              Define a trigger, a condition and an action. Sensitive actions
              require approval.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={createRule} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="rule-name">Rule name</Label>
              <Input
                id="rule-name"
                required
                placeholder="e.g. Restock reminder"
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rule-trigger">IF trigger</Label>
              <select
                id="rule-trigger"
                value={form.trigger}
                onChange={(event) =>
                  setForm({ ...form, trigger: event.target.value })
                }
                className="h-11 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70"
              >
                {triggers.map((trigger) => (
                  <option key={trigger}>{trigger}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rule-condition">AND condition</Label>
              <Input
                id="rule-condition"
                placeholder="e.g. Quantity < reorder level"
                value={form.condition}
                onChange={(event) =>
                  setForm({ ...form, condition: event.target.value })
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rule-action">THEN action</Label>
              <select
                id="rule-action"
                value={form.action}
                onChange={(event) =>
                  setForm({ ...form, action: event.target.value })
                }
                className="h-11 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70"
              >
                {actions.map((action) => (
                  <option key={action}>{action}</option>
                ))}
              </select>
            </div>
            <div className={cn("rounded-sm bg-canvas p-3 text-[11px] text-ink-soft")}>
              <span className="font-bold text-[#8a6d00]">IF</span>{" "}
              {form.trigger} <span className="font-bold text-teal">AND</span>{" "}
              {form.condition || "condition"} <span className="font-bold text-success">THEN</span>{" "}
              {form.action}
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Create rule</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </PageContainer>
  );
}
