"use client";

import { Bell, PackageSearch, ReceiptText, Wallet } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const notifications = [
  {
    icon: PackageSearch,
    title: "3 products are low on stock",
    time: "10 min ago",
    tone: "bg-orange/15 text-[#b96a1f]",
  },
  {
    icon: ReceiptText,
    title: "Invoice DUK-INV-2040 is pending",
    time: "1 hour ago",
    tone: "bg-brand-light text-[#8a6d00]",
  },
  {
    icon: Wallet,
    title: "Payment of ₹1,240 received",
    time: "2 hours ago",
    tone: "bg-success/10 text-success",
  },
];

export function NotificationMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label="Notifications"
        >
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-2 top-2 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-danger opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-danger" />
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <div className="flex items-center justify-between px-2.5 py-1.5">
          <span className="text-[13px] font-bold text-ink">Notifications</span>
          <Badge variant="default">{notifications.length} new</Badge>
        </div>
        <DropdownMenuSeparator />
        {notifications.map((item) => (
          <DropdownMenuItem key={item.title} className="items-start py-2.5">
            <span
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm ${item.tone}`}
            >
              <item.icon className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold text-ink">
                {item.title}
              </span>
              <span className="block text-[11px] text-ink-soft">
                {item.time}
              </span>
            </span>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem className="justify-center text-[12px] font-semibold text-ink-soft">
          View all notifications
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
