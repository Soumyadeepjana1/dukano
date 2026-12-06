import type { Metadata } from "next";
import {
  Clock,
  IndianRupee,
  PackageCheck,
  Plus,
  Truck,
} from "lucide-react";

import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { purchaseOrders, type PurchaseOrder } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export const metadata: Metadata = { title: "Purchases" };

function purchaseVariant(status: PurchaseOrder["status"]) {
  switch (status) {
    case "Received":
      return "success" as const;
    case "Partial":
      return "warning" as const;
    default:
      return "secondary" as const;
  }
}

const columns: DataTableColumn<PurchaseOrder>[] = [
  {
    key: "number",
    header: "PO number",
    render: (row) => (
      <span className="font-semibold text-ink">{row.number}</span>
    ),
  },
  {
    key: "supplier",
    header: "Supplier",
    render: (row) => <span className="text-ink">{row.supplier}</span>,
  },
  {
    key: "items",
    header: "Items",
    align: "right",
    render: (row) => <span className="text-ink-soft">{row.items}</span>,
  },
  {
    key: "amount",
    header: "Amount",
    align: "right",
    render: (row) => (
      <span className="font-bold text-ink">{formatCurrency(row.amount)}</span>
    ),
  },
  {
    key: "date",
    header: "Date",
    align: "right",
    render: (row) => <span className="text-ink-soft">{row.date}</span>,
  },
  {
    key: "status",
    header: "Status",
    align: "right",
    render: (row) => (
      <Badge variant={purchaseVariant(row.status)}>{row.status}</Badge>
    ),
  },
];

export default function PurchasesPage() {
  const total = purchaseOrders.reduce((sum, order) => sum + order.amount, 0);
  const pending = purchaseOrders.filter(
    (order) => order.status !== "Received",
  ).length;

  return (
    <PageContainer>
      <PageHeader
        title="Purchases"
        description="Record purchase orders and keep stock flowing into your shop."
        breadcrumb="Operations / Purchases"
        actions={
          <Button>
            <Plus /> New purchase
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Purchase value"
          value={formatCurrency(total)}
          change={6.4}
          hint="this month"
          icon={IndianRupee}
          tone="brand"
        />
        <StatCard
          title="Purchase orders"
          value={String(purchaseOrders.length)}
          hint="this month"
          icon={Truck}
          tone="teal"
        />
        <StatCard
          title="Received"
          value={String(purchaseOrders.filter((o) => o.status === "Received").length)}
          hint="fully stocked"
          icon={PackageCheck}
          tone="success"
        />
        <StatCard
          title="Pending"
          value={String(pending)}
          hint="awaiting delivery"
          icon={Clock}
          tone="orange"
        />
      </div>

      <div className="mt-4">
        <DataTable
          columns={columns}
          data={purchaseOrders}
          getRowKey={(row) => row.id}
        />
      </div>
    </PageContainer>
  );
}
