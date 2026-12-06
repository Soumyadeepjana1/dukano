"use client";

import { Bell, PackageCheck, TrendingUp, Wallet } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Notification {
  id: string;
  title: string;
  description: string;
  icon: "stock" | "sales" | "dues";
}

const sampleNotifications: Notification[] = [
  {
    id: "n1",
    title: "Low stock alert",
    description: "5 products are below reorder level.",
    icon: "stock",
  },
  {
    id: "n2",
    title: "Daily sales summary",
    description: "Today's sales: ₹48,290.",
    icon: "sales",
  },
  {
    id: "n3",
    title: "Customer dues",
    description: "3 customers have pending dues.",
    icon: "dues",
  },
];

const iconMap = {
  stock: PackageCheck,
  sales: TrendingUp,
  dues: Wallet,
} as const;

/** Notifications bell with a dropdown list of (mock) alerts. */
export function NotificationMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open notifications"
          className="rounded-full"
        >
          <Bell className="size-4" />
          <span className="absolute top-2 right-2 size-2 rounded-full bg-destructive" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel>Notifications</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {sampleNotifications.map((notification) => {
          const Icon = iconMap[notification.icon];
          return (
            <div
              key={notification.id}
              className="flex items-start gap-3 rounded-md px-2 py-2 hover:bg-muted/60"
            >
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Icon className="size-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium leading-tight">
                  {notification.title}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {notification.description}
                </p>
              </div>
            </div>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}