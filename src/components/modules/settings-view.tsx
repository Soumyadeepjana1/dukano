"use client";

import * as React from "react";
import {
  Bell,
  Building2,
  Check,
  Save,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type Tab = "business" | "preferences" | "notifications" | "security";

const tabs: { id: Tab; label: string; icon: typeof Building2 }[] = [
  { id: "business", label: "Business profile", icon: Building2 },
  { id: "preferences", label: "Preferences", icon: SlidersHorizontal },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: ShieldCheck },
];

export function SettingsView() {
  const [tab, setTab] = React.useState<Tab>("business");
  const [saved, setSaved] = React.useState(false);
  const [business, setBusiness] = React.useState({
    name: siteConfig.business.name,
    owner: siteConfig.user.name,
    phone: "+91 98765 43210",
    gstin: "22AAAAA0000A1Z5",
    address: "12, Park Street, Kolkata, West Bengal 700016",
    currency: "INR (₹)",
    timezone: "Asia/Kolkata",
  });
  const [prefs, setPrefs] = React.useState({
    language: "English",
    dateFormat: "DD MMM YYYY",
    compact: false,
  });
  const [notifications, setNotifications] = React.useState({
    lowStock: true,
    dues: true,
    dailySummary: true,
    marketing: false,
  });
  const [security, setSecurity] = React.useState({
    twoFactor: true,
    loginAlerts: true,
  });

  function save() {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  }

  return (
    <PageContainer>
      <PageHeader
        title="Settings"
        description="Configure your business profile, preferences and security."
        breadcrumb="Manage / Settings"
        actions={
          <Button onClick={save}>
            {saved ? <Check /> : <Save />}
            {saved ? "Saved" : "Save changes"}
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[240px_1fr]">
        <div className="flex gap-1.5 overflow-x-auto lg:flex-col lg:gap-1">
          {tabs.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-sm px-3 py-2.5 text-left text-[13px] font-semibold transition-colors",
                tab === item.id
                  ? "bg-brand-light text-[#202124] dark:bg-brand/15 dark:text-brand"
                  : "text-ink-soft hover:bg-black/[0.04] hover:text-ink dark:hover:bg-white/5",
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </div>

        <Card>
          {tab === "business" ? (
            <>
              <CardHeader>
                <CardTitle>Business profile</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="biz-name">Business name</Label>
                  <Input
                    id="biz-name"
                    value={business.name}
                    onChange={(event) =>
                      setBusiness({ ...business, name: event.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="biz-owner">Owner name</Label>
                  <Input
                    id="biz-owner"
                    value={business.owner}
                    onChange={(event) =>
                      setBusiness({ ...business, owner: event.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="biz-phone">Phone</Label>
                  <Input
                    id="biz-phone"
                    value={business.phone}
                    onChange={(event) =>
                      setBusiness({ ...business, phone: event.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="biz-gstin">GSTIN</Label>
                  <Input
                    id="biz-gstin"
                    value={business.gstin}
                    onChange={(event) =>
                      setBusiness({ ...business, gstin: event.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="biz-currency">Currency</Label>
                  <Input
                    id="biz-currency"
                    value={business.currency}
                    onChange={(event) =>
                      setBusiness({ ...business, currency: event.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="biz-address">Address</Label>
                  <Input
                    id="biz-address"
                    value={business.address}
                    onChange={(event) =>
                      setBusiness({ ...business, address: event.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="biz-timezone">Timezone</Label>
                  <Input
                    id="biz-timezone"
                    value={business.timezone}
                    onChange={(event) =>
                      setBusiness({ ...business, timezone: event.target.value })
                    }
                  />
                </div>
              </CardContent>
            </>
          ) : null}

          {tab === "preferences" ? (
            <>
              <CardHeader>
                <CardTitle>Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="pref-language">Language</Label>
                    <select
                      id="pref-language"
                      value={prefs.language}
                      onChange={(event) =>
                        setPrefs({ ...prefs, language: event.target.value })
                      }
                      className="h-11 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70"
                    >
                      <option>English</option>
                      <option>हिन्दी (Hindi)</option>
                      <option>বাংলা (Bengali)</option>
                      <option>मराठी (Marathi)</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="pref-date">Date format</Label>
                    <select
                      id="pref-date"
                      value={prefs.dateFormat}
                      onChange={(event) =>
                        setPrefs({ ...prefs, dateFormat: event.target.value })
                      }
                      className="h-11 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70"
                    >
                      <option>DD MMM YYYY</option>
                      <option>DD/MM/YYYY</option>
                      <option>MM/DD/YYYY</option>
                    </select>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-sm border border-line p-3">
                  <div>
                    <p className="text-[13px] font-semibold text-ink">
                      Compact density
                    </p>
                    <p className="text-[11px] text-ink-soft">
                      Show more rows on larger screens.
                    </p>
                  </div>
                  <Switch
                    checked={prefs.compact}
                    onCheckedChange={(checked) =>
                      setPrefs({ ...prefs, compact: checked })
                    }
                  />
                </div>
              </CardContent>
            </>
          ) : null}

          {tab === "notifications" ? (
            <>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {[
                  {
                    key: "lowStock" as const,
                    title: "Low stock alerts",
                    desc: "Notify when a product falls below its reorder level.",
                  },
                  {
                    key: "dues" as const,
                    title: "Payment reminders",
                    desc: "Remind you about pending customer dues.",
                  },
                  {
                    key: "dailySummary" as const,
                    title: "Daily summary",
                    desc: "Receive a daily sales and profit summary.",
                  },
                  {
                    key: "marketing" as const,
                    title: "Product updates",
                    desc: "News about new DUKANO features.",
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between rounded-sm border border-line p-3"
                  >
                    <div>
                      <p className="text-[13px] font-semibold text-ink">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-ink-soft">{item.desc}</p>
                    </div>
                    <Switch
                      checked={notifications[item.key]}
                      onCheckedChange={(checked) =>
                        setNotifications({ ...notifications, [item.key]: checked })
                      }
                    />
                  </div>
                ))}
              </CardContent>
            </>
          ) : null}

          {tab === "security" ? (
            <>
              <CardHeader>
                <CardTitle>Security</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="sec-current">Current password</Label>
                    <Input id="sec-current" type="password" placeholder="••••••••" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="sec-new">New password</Label>
                    <Input id="sec-new" type="password" placeholder="••••••••" />
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-sm border border-line p-3">
                  <div>
                    <p className="text-[13px] font-semibold text-ink">
                      Two-factor authentication
                    </p>
                    <p className="text-[11px] text-ink-soft">
                      Add an extra layer of security to your account.
                    </p>
                  </div>
                  <Switch
                    checked={security.twoFactor}
                    onCheckedChange={(checked) =>
                      setSecurity({ ...security, twoFactor: checked })
                    }
                  />
                </div>
                <div className="flex items-center justify-between rounded-sm border border-line p-3">
                  <div>
                    <p className="text-[13px] font-semibold text-ink">
                      Login alerts
                    </p>
                    <p className="text-[11px] text-ink-soft">
                      Get notified about new sign-ins.
                    </p>
                  </div>
                  <Switch
                    checked={security.loginAlerts}
                    onCheckedChange={(checked) =>
                      setSecurity({ ...security, loginAlerts: checked })
                    }
                  />
                </div>
              </CardContent>
            </>
          ) : null}
        </Card>
      </div>
    </PageContainer>
  );
}
