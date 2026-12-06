import type { Metadata } from "next";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Flag,
  GitBranch,
  Server,
  ShieldAlert,
  Ticket,
  Users,
} from "lucide-react";

import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { adminTickets, systemHealth } from "@/lib/advanced-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Admin" };

const featureFlags = [
  { name: "Automation engine", key: "automation_engine", enabled: true },
  { name: "AI agents", key: "ai_agents", enabled: true },
  { name: "Omnichannel commerce", key: "omnichannel", enabled: true, beta: true },
  { name: "Supplier marketplace", key: "supplier_marketplace", enabled: false },
  { name: "Offline v2 sync", key: "offline_v2", enabled: true },
  { name: "Multi-business", key: "multi_business", enabled: true },
];

const versions = [
  { platform: "Web dashboard", version: "1.0.0", status: "Live" },
  { platform: "Android app", version: "0.9.2", status: "Beta" },
  { platform: "Public API", version: "v1", status: "Stable" },
];

const auditLog = [
  { actor: "admin@dukano.app", action: "Enabled feature flag offline_v2", time: "2 min ago" },
  { actor: "system", action: "Sync service latency alert", time: "18 min ago" },
  { actor: "admin@dukano.app", action: "Resolved ticket #t3", time: "1 hr ago" },
  { actor: "system", action: "Nightly backup verified", time: "6 hr ago" },
];

function healthTone(status: string) {
  if (status === "Operational") return "success" as const;
  if (status === "Degraded") return "warning" as const;
  return "destructive" as const;
}

export default function AdminPage() {
  const openTickets = adminTickets.filter((ticket) => ticket.status !== "Resolved").length;

  return (
    <PageContainer>
      <PageHeader
        title="Admin & Support"
        description="Operational controls for the DUKANO platform."
        breadcrumb="Platform / Admin"
        actions={<Badge variant="warning">Internal only</Badge>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Open tickets" value={String(openTickets)} hint="awaiting reply" icon={Ticket} tone="orange" />
        <StatCard title="Active users" value="12,480" change={6.4} hint="this month" icon={Users} tone="brand" />
        <StatCard title="Uptime (30d)" value="99.94%" hint="all services" icon={Activity} tone="success" />
        <StatCard title="Abuse reports" value="2" hint="under review" icon={ShieldAlert} tone="danger" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center gap-2">
            <Server className="h-4 w-4 text-teal" />
            <CardTitle>System health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {systemHealth.map((service) => (
              <div
                key={service.name}
                className="flex items-center justify-between rounded-sm border border-line p-2.5"
              >
                <div>
                  <p className="text-[12px] font-semibold text-ink">{service.name}</p>
                  <p className="text-[10px] text-ink-soft">Latency {service.latency}</p>
                </div>
                <Badge variant={healthTone(service.status)}>{service.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center gap-2">
            <Flag className="h-4 w-4 text-[#7C6BFF]" />
            <CardTitle>Feature flags</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {featureFlags.map((flag) => (
              <div
                key={flag.key}
                className="flex items-center justify-between rounded-sm border border-line p-2.5"
              >
                <div>
                  <p className="text-[12px] font-semibold text-ink">{flag.name}</p>
                  <p className="font-mono text-[10px] text-ink-soft">{flag.key}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  {flag.beta ? <Badge variant="info">Beta</Badge> : null}
                  <Badge variant={flag.enabled ? "success" : "secondary"}>
                    {flag.enabled ? "On" : "Off"}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center gap-2">
            <Ticket className="h-4 w-4 text-orange" />
            <CardTitle>Support tickets</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-[12px]">
              <thead>
                <tr className="border-b border-line text-left text-ink-soft">
                  <th className="pb-2 font-semibold">Subject</th>
                  <th className="pb-2 font-semibold">Priority</th>
                  <th className="pb-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {adminTickets.map((ticket) => (
                  <tr key={ticket.id} className="border-b border-line/70 last:border-0">
                    <td className="py-2">
                      <p className="font-semibold text-ink">{ticket.subject}</p>
                      <p className="text-[10px] text-ink-soft">{ticket.user}</p>
                    </td>
                    <td className="py-2">
                      <Badge
                        variant={
                          ticket.priority === "High"
                            ? "destructive"
                            : ticket.priority === "Medium"
                              ? "warning"
                              : "secondary"
                        }
                      >
                        {ticket.priority}
                      </Badge>
                    </td>
                    <td className="py-2">
                      <Badge
                        variant={
                          ticket.status === "Resolved"
                            ? "success"
                            : ticket.status === "Open"
                              ? "warning"
                              : "info"
                        }
                      >
                        {ticket.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center gap-2">
            <GitBranch className="h-4 w-4 text-teal" />
            <CardTitle>App versions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {versions.map((version) => (
              <div
                key={version.platform}
                className="flex items-center justify-between rounded-sm border border-line p-2.5"
              >
                <div>
                  <p className="text-[12px] font-semibold text-ink">{version.platform}</p>
                  <p className="font-mono text-[10px] text-ink-soft">{version.version}</p>
                </div>
                <Badge variant={version.status === "Live" || version.status === "Stable" ? "success" : "info"}>
                  {version.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader className="flex-row items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-orange" />
          <CardTitle>Operational audit log</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1.5">
          {auditLog.map((entry, index) => (
            <div
              key={index}
              className={cn(
                "flex items-center justify-between rounded-sm px-2 py-1.5 text-[11px]",
                index % 2 === 0 ? "bg-canvas" : "",
              )}
            >
              <span className="flex items-center gap-1.5 text-ink-soft">
                <CheckCircle2 className="h-3 w-3 text-teal" />
                <span className="font-mono">{entry.actor}</span> · {entry.action}
              </span>
              <span className="text-ink-soft">{entry.time}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="mt-4">
        <CardContent className="flex items-start gap-2 p-4 text-[12px] text-ink-soft">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
          Administrators can only access operational metadata. Private customer
          business records are never exposed through the admin platform.
        </CardContent>
      </Card>
    </PageContainer>
  );
}
