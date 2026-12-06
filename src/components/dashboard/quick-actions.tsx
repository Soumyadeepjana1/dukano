"use client";

import Link from "next/link";
import {
  Package,
  ShoppingBag,
  ShoppingCart,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { quickActions } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  ShoppingCart,
  Package,
  ShoppingBag,
  Wallet,
};

/** Quick action tiles that navigate to their module pages. */
export function QuickActions() {
  return (
    <Card>
      <CardContent className="p-5">
        <h2 className="mb-4 text-base font-semibold">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((action) => {
            const Icon = iconMap[action.icon];
            return (
              <Link
                key={action.label}
                href={action.href}
                className="group flex flex-col items-start gap-2 rounded-xl border border-border p-3 transition-colors hover:bg-accent hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-4" aria-hidden="true" />
                </div>
                <span className="text-sm font-medium">{action.label}</span>
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}