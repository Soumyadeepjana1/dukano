"use client";

import * as React from "react";
import {
  Bot,
  CheckCircle2,
  Database,
  Download,
  Lock,
  ShieldCheck,
  Smartphone,
  Trash2,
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
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const sessions = [
  { id: "s1", device: "Chrome · Windows", location: "Kolkata, IN", current: true },
  { id: "s2", device: "DUKANO Android · Pixel 6", location: "Kolkata, IN", current: false },
  { id: "s3", device: "Safari · iPhone 13", location: "Howrah, IN", current: false },
];

export function PrivacyView() {
  const [autoBackup, setAutoBackup] = React.useState(true);
  const [aiShare, setAiShare] = React.useState(true);
  const [analytics, setAnalytics] = React.useState(false);
  const [activeSessions, setActiveSessions] = React.useState(sessions);

  return (
    <PageContainer>
      <PageHeader
        title="Privacy & Data Control"
        description="You own your business data. Export, back up or delete it anytime."
        breadcrumb="Platform / Privacy"
        actions={
          <Button variant="outline">
            <Download /> Export all data
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Account data overview</CardTitle>
            <CardDescription>What DUKANO stores about you</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5 text-[13px]">
            {[
              ["Account", siteConfig.user.email],
              ["Role", siteConfig.user.role],
              ["Businesses", "3 workspaces"],
              ["Member since", "January 2026"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between border-b border-dashed border-line pb-2 last:border-0"
              >
                <span className="text-ink-soft">{label}</span>
                <span className="font-semibold text-ink">{value}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Backup controls</CardTitle>
            <CardDescription>Keep your data safe and portable</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between rounded-sm border border-line p-3">
              <div>
                <p className="text-[13px] font-semibold text-ink">
                  Automatic cloud backup
                </p>
                <p className="text-[11px] text-ink-soft">
                  Last backup: Today, 6:00 AM
                </p>
              </div>
              <Switch checked={autoBackup} onCheckedChange={setAutoBackup} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm">
                <Download className="h-3.5 w-3.5" /> Export JSON
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-3.5 w-3.5" /> Export CSV
              </Button>
            </div>
            <p className="flex items-center gap-1.5 text-[11px] text-success">
              <CheckCircle2 className="h-3.5 w-3.5" /> Backup verified and
              restorable.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Device sessions</CardTitle>
            <CardDescription>Signed-in devices</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {activeSessions.map((session) => (
              <div
                key={session.id}
                className="flex items-center gap-3 rounded-sm border border-line p-2.5"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-canvas text-ink-soft">
                  <Smartphone className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-semibold text-ink">
                    {session.device}
                  </p>
                  <p className="text-[10px] text-ink-soft">{session.location}</p>
                </div>
                {session.current ? (
                  <Badge variant="success">This device</Badge>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setActiveSessions((current) =>
                        current.filter((item) => item.id !== session.id),
                      )
                    }
                  >
                    Revoke
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI & analytics preferences</CardTitle>
            <CardDescription>Control how your data is used</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            <div className="flex items-center justify-between rounded-sm border border-line p-3">
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-[#7C6BFF]" />
                <div>
                  <p className="text-[13px] font-semibold text-ink">
                    Share data with AI
                  </p>
                  <p className="text-[11px] text-ink-soft">
                    Enables advanced natural-language insights.
                  </p>
                </div>
              </div>
              <Switch checked={aiShare} onCheckedChange={setAiShare} />
            </div>
            <div className="flex items-center justify-between rounded-sm border border-line p-3">
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-teal" />
                <div>
                  <p className="text-[13px] font-semibold text-ink">
                    Anonymous analytics
                  </p>
                  <p className="text-[11px] text-ink-soft">
                    Help improve DUKANO with usage data.
                  </p>
                </div>
              </div>
              <Switch checked={analytics} onCheckedChange={setAnalytics} />
            </div>
            <div className="flex items-center justify-between rounded-sm border border-line p-3">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-success" />
                <div>
                  <p className="text-[13px] font-semibold text-ink">
                    Data retention
                  </p>
                  <p className="text-[11px] text-ink-soft">
                    Keep records for 7 years.
                  </p>
                </div>
              </div>
              <Badge variant="secondary">7 years</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-4 border-danger/40">
        <CardHeader>
          <CardTitle className="text-danger">Danger zone</CardTitle>
          <CardDescription>
            Permanently delete your account and all business data.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ConfirmationDialog
            trigger={
              <Button variant="destructive">
                <Trash2 /> Delete account
              </Button>
            }
            title="Delete account?"
            description="This permanently removes your account and all business records. This cannot be undone."
            confirmLabel="Delete permanently"
            destructive
          />
        </CardContent>
      </Card>

      <Card className="mt-4">
        <CardContent className="flex items-start gap-2 p-4 text-[12px] text-ink-soft">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
          Your business records are encrypted in transit and at rest. DUKANO
          collects only the data required to run your shop.
        </CardContent>
      </Card>
    </PageContainer>
  );
}
