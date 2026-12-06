"use client";

import * as React from "react";
import {
  ArrowRight,
  Globe2,
  MessageCircle,
  PackageCheck,
  QrCode,
  RefreshCw,
  ShoppingBag,
  Store,
  Truck,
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
import { StatCard } from "@/components/shared/stat-card";
import { onlineOrders, type OnlineOrder } from "@/lib/advanced-data";
import { cn, formatCurrency } from "@/lib/utils";

type Status = OnlineOrder["status"];

const statusOrder: Status[] = ["New", "Packing", "Ready", "Delivered"];

const channelIcon: Record<OnlineOrder["channel"], typeof Store> = {
  QR: QrCode,
  WhatsApp: MessageCircle,
  Catalogue: ShoppingBag,
  Pickup: Store,
};

const statusTone: Record<Status, string> = {
  New: "border-brand/50 bg-brand-light/40",
  Packing: "border-orange/40 bg-orange/5",
  Ready: "border-teal/40 bg-teal/5",
  Delivered: "border-success/40 bg-success/5",
};

const statusBadge: Record<Status, "warning" | "info" | "success" | "secondary"> = {
  New: "warning",
  Packing: "warning",
  Ready: "info",
  Delivered: "success",
};

export function CommerceView() {
  const [orders, setOrders] = React.useState<OnlineOrder[]>(onlineOrders);

  function advance(id: string) {
    setOrders((current) =>
      current.map((order) => {
        if (order.id !== id) return order;
        const index = statusOrder.indexOf(order.status);
        const next = statusOrder[Math.min(index + 1, statusOrder.length - 1)];
        return { ...order, status: next };
      }),
    );
  }

  const channels = [
    { label: "QR ordering", icon: QrCode, value: orders.filter((o) => o.channel === "QR").length },
    { label: "WhatsApp", icon: MessageCircle, value: orders.filter((o) => o.channel === "WhatsApp").length },
    { label: "Catalogue", icon: ShoppingBag, value: orders.filter((o) => o.channel === "Catalogue").length },
    { label: "Pickup", icon: Store, value: orders.filter((o) => o.channel === "Pickup").length },
  ];

  return (
    <PageContainer>
      <PageHeader
        title="Omnichannel Commerce"
        description="Bring in-store, online and WhatsApp orders into one flow."
        breadcrumb="Commerce / Omnichannel"
        actions={<Badge variant="success">Synced</Badge>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Online orders"
          value={String(orders.length)}
          change={18.2}
          hint="today"
          icon={Globe2}
          tone="brand"
        />
        <StatCard
          title="New"
          value={String(orders.filter((o) => o.status === "New").length)}
          hint="awaiting action"
          icon={ShoppingBag}
          tone="orange"
        />
        <StatCard
          title="Ready"
          value={String(orders.filter((o) => o.status === "Ready").length)}
          hint="for pickup/delivery"
          icon={PackageCheck}
          tone="teal"
        />
        <StatCard
          title="Delivered"
          value={String(orders.filter((o) => o.status === "Delivered").length)}
          hint="completed today"
          icon={Truck}
          tone="success"
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {channels.map((channel) => (
          <Card key={channel.label} className="p-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-brand-light text-[#8a6d00]">
                <channel.icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] text-ink-soft">{channel.label}</p>
                <p className="text-[15px] font-extrabold text-ink">
                  {channel.value} orders
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-4">
        {statusOrder.map((status) => {
          const columnOrders = orders.filter((order) => order.status === status);
          return (
            <div
              key={status}
              className={cn(
                "rounded-md border p-3",
                statusTone[status],
              )}
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[12px] font-bold text-ink">{status}</span>
                <Badge variant={statusBadge[status]}>
                  {columnOrders.length}
                </Badge>
              </div>
              <div className="space-y-2">
                {columnOrders.map((order) => {
                  const Icon = channelIcon[order.channel];
                  const canAdvance = order.status !== "Delivered";
                  return (
                    <div
                      key={order.id}
                      className="rounded-sm border border-line bg-surface p-2.5 shadow-sm"
                    >
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold text-ink-soft">
                        <Icon className="h-3 w-3" /> {order.channel}
                      </div>
                      <p className="mt-1 truncate text-[12px] font-semibold text-ink">
                        {order.customer}
                      </p>
                      <div className="mt-1 flex items-center justify-between">
                        <span className="text-[13px] font-extrabold text-ink">
                          {formatCurrency(order.amount)}
                        </span>
                        <span className="text-[10px] text-ink-soft">
                          {order.time}
                        </span>
                      </div>
                      {canAdvance ? (
                        <Button
                          size="sm"
                          variant="outline"
                          className="mt-2 h-7 w-full text-[11px]"
                          onClick={() => advance(order.id)}
                        >
                          Move to next <ArrowRight className="h-3 w-3" />
                        </Button>
                      ) : (
                        <p className="mt-2 text-center text-[10px] font-semibold text-success">
                          Completed
                        </p>
                      )}
                    </div>
                  );
                })}
                {columnOrders.length === 0 ? (
                  <p className="py-4 text-center text-[11px] text-ink-soft">
                    No orders
                  </p>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      <Card className="mt-4">
        <CardHeader className="flex-row items-center gap-2">
          <RefreshCw className="h-4 w-4 text-teal" />
          <CardTitle>Inventory consistency</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-[12px] text-ink-soft">
            Online stock is only shown as available after the latest local stock
            state is synchronised. Orders that would oversell are held for
            review rather than accepted.
          </p>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
