"use client";

import * as React from "react";
import {
  ArrowRight,
  Check,
  CreditCard,
  Crown,
  ShieldCheck,
  Sparkles,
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
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { plans, type Plan } from "@/lib/advanced-data";
import { cn } from "@/lib/utils";

const entitlements = [
  { label: "Businesses", values: ["1", "1", "3", "Unlimited"] },
  { label: "Products", values: ["100", "Unlimited", "Unlimited", "Unlimited"] },
  { label: "Branches", values: ["1", "1", "3", "Unlimited"] },
  { label: "AI queries / month", values: ["20", "200", "1,000", "Unlimited"] },
  { label: "Cloud backup", values: ["—", "Daily", "Hourly", "Realtime"] },
  { label: "Advanced reports", values: ["—", "—", "✓", "✓"] },
  { label: "Supplier tools", values: ["—", "—", "—", "✓"] },
  { label: "Advanced staff controls", values: ["—", "—", "—", "✓"] },
];

export function PlansView() {
  const [yearly, setYearly] = React.useState(false);
  const [currentId, setCurrentId] = React.useState(
    plans.find((plan) => plan.current)?.id ?? "free",
  );
  const current = plans.find((plan) => plan.id === currentId) ?? plans[0];

  function choose(plan: Plan) {
    setCurrentId(plan.id);
  }

  return (
    <PageContainer>
      <PageHeader
        title="Plans & Billing"
        description="Choose the plan that fits your business. Change or cancel anytime."
        breadcrumb="Platform / Plans"
        actions={
          <Button variant="outline">
            <CreditCard /> Manage billing
          </Button>
        }
      />

      <Card className="mb-4 flex flex-col gap-3 border-brand p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-brand-light text-[#8a6d00]">
            <Crown className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[13px] font-bold text-ink">
              Current plan: {current.name}
            </p>
            <p className="text-[11px] text-ink-soft">
              Renews on 1 Jan 2027 · {current.price} {current.period}
            </p>
          </div>
        </div>
        <Badge variant="success">Active</Badge>
      </Card>

      <div className="mb-4 flex items-center justify-center gap-1 rounded-full border border-line bg-surface p-1 text-[12px] font-semibold">
        <button
          onClick={() => setYearly(false)}
          className={cn(
            "rounded-full px-4 py-1.5 transition-colors",
            !yearly ? "bg-brand text-ink" : "text-ink-soft",
          )}
        >
          Monthly
        </button>
        <button
          onClick={() => setYearly(true)}
          className={cn(
            "rounded-full px-4 py-1.5 transition-colors",
            yearly ? "bg-brand text-ink" : "text-ink-soft",
          )}
        >
          Yearly · save 20%
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => {
          const isCurrent = plan.id === currentId;
          return (
            <Card
              key={plan.id}
              className={cn(
                "relative flex flex-col p-5 transition-all",
                plan.highlighted
                  ? "border-brand shadow-card"
                  : "border-line",
                isCurrent && "ring-2 ring-teal/40",
              )}
            >
              {plan.highlighted ? (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-brand px-2.5 py-0.5 text-[10px] font-extrabold text-ink">
                  Most popular
                </span>
              ) : null}
              <div className="flex items-center justify-between">
                <p className="text-[15px] font-extrabold text-ink">{plan.name}</p>
                {isCurrent ? (
                  <Badge variant="success">Current</Badge>
                ) : null}
              </div>
              <p className="mt-3 text-[26px] font-extrabold tracking-tight text-ink">
                {plan.price}
                <span className="ml-1 text-[11px] font-medium text-ink-soft">
                  /{yearly ? "mo, billed yearly" : plan.period}
                </span>
              </p>
              <p className="mt-1 text-[11px] leading-snug text-ink-soft">
                {plan.description}
              </p>
              <ul className="mt-3 flex-1 space-y-1.5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-1.5 text-[12px] text-ink-soft"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-4 w-full"
                variant={isCurrent ? "outline" : plan.highlighted ? "default" : "secondary"}
                disabled={isCurrent}
                onClick={() => choose(plan)}
              >
                {isCurrent ? "Current plan" : `Switch to ${plan.name}`}
                {!isCurrent ? <ArrowRight /> : null}
              </Button>
            </Card>
          );
        })}
      </div>

      <Card className="mt-4">
        <CardHeader>
          <CardTitle>Feature entitlements</CardTitle>
          <CardDescription>
            Limits are configured by the backend and may change.
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-[12px]">
            <thead>
              <tr className="border-b border-line text-left text-ink-soft">
                <th className="pb-2 font-semibold">Feature</th>
                {plans.map((plan) => (
                  <th key={plan.id} className="pb-2 text-center font-semibold">
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {entitlements.map((row) => (
                <tr key={row.label} className="border-b border-line/70 last:border-0">
                  <td className="py-2 text-ink-soft">{row.label}</td>
                  {row.values.map((value, index) => (
                    <td
                      key={`${row.label}-${index}`}
                      className={cn(
                        "py-2 text-center font-semibold",
                        value === "✓"
                          ? "text-teal"
                          : value === "—"
                            ? "text-ink-soft/50"
                            : "text-ink",
                      )}
                    >
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Card className="p-4">
          <p className="flex items-start gap-2 text-[12px] text-ink-soft">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
            If your subscription expires, you will still be able to view, export
            and back up your own business data. You are never locked out.
          </p>
        </Card>
        <Card className="p-4">
          <p className="flex items-start gap-2 text-[12px] text-ink-soft">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#7C6BFF]" />
            Prices shown are sample values. Real pricing and entitlements are
            served by the backend and can be changed without an app update.
          </p>
        </Card>
      </div>
    </PageContainer>
  );
}
