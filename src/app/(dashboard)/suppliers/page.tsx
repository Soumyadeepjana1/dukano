import type { Metadata } from "next";
import { Factory, IndianRupee, Phone, Plus, Truck, Wallet } from "lucide-react";

import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { suppliers } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export const metadata: Metadata = { title: "Suppliers" };

export default function SuppliersPage() {
  const outstanding = suppliers.reduce(
    (sum, supplier) => sum + supplier.outstanding,
    0,
  );

  return (
    <PageContainer>
      <PageHeader
        title="Suppliers"
        description="Manage supplier relationships, contacts and outstanding balances."
        breadcrumb="Operations / Suppliers"
        actions={
          <Button>
            <Plus /> Add supplier
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Suppliers"
          value={String(suppliers.length)}
          hint="active partners"
          icon={Factory}
          tone="brand"
        />
        <StatCard
          title="Outstanding"
          value={formatCurrency(outstanding)}
          hint="payable to suppliers"
          icon={Wallet}
          tone="orange"
        />
        <StatCard
          title="Purchases"
          value={formatCurrency(98800)}
          hint="this month"
          icon={Truck}
          tone="teal"
        />
        <StatCard
          title="Paid"
          value={formatCurrency(67800)}
          hint="this month"
          icon={IndianRupee}
          tone="success"
        />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {suppliers.map((supplier) => (
          <div
            key={supplier.id}
            className="rounded-md border border-line bg-surface p-4 shadow-card"
          >
            <div className="flex items-start gap-3">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm text-base font-extrabold text-[#202124]"
                style={{ backgroundColor: supplier.tint }}
              >
                {supplier.name.slice(0, 2).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-bold text-ink">
                  {supplier.name}
                </p>
                <p className="flex items-center gap-1 text-[11px] text-ink-soft">
                  <Phone className="h-3 w-3" /> {supplier.contact}
                </p>
              </div>
              <Badge variant={supplier.outstanding > 0 ? "warning" : "success"}>
                {supplier.outstanding > 0 ? "Due" : "Settled"}
              </Badge>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-sm bg-canvas p-3">
              <div>
                <p className="text-[10px] uppercase tracking-wide text-ink-soft">
                  Outstanding
                </p>
                <p className="text-[15px] font-extrabold text-ink">
                  {formatCurrency(supplier.outstanding)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-wide text-ink-soft">
                  Last order
                </p>
                <p className="text-[12px] font-semibold text-ink">
                  {supplier.lastOrder}
                </p>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm">
                View ledger
              </Button>
              <Button size="sm" disabled={supplier.outstanding === 0}>
                Record payment
              </Button>
            </div>
          </div>
        ))}
      </div>
    </PageContainer>
  );
}
