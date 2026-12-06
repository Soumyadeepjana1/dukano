"use client";

import { Badge } from "@/components/ui/badge";
import { DataTable, type Column } from "@/components/shared/data-table";
import { recentTransactions } from "@/lib/data";
import type { Transaction } from "@/types";
import { cn } from "cn";

const statusBadge: Record<Transaction["status"], { label: string; className: string }> = {
  paid: {
    label: "Paid",
    className: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
  pending: {
    label: "Pending",
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  refunded: {
    label: "Refunded",
    className: "bg-destructive/10 text-destructive",
  },
};

const columns: Column<Transaction>[] = [
  {
    key: "id",
    header: "Transaction",
    render: (row) => <span className="font-medium">{row.id}</span>,
  },
  { key: "customer", header: "Customer" },
  { key: "date", header: "Date" },
  {
    key: "status",
    header: "Status",
    render: (row) => (
      <Badge variant="outline" className={cn("border-transparent capitalize", statusBadge[row.status].className)}>
        {statusBadge[row.status].label}
      </Badge>
    ),
  },
  {
    key: "amount",
    header: "Amount",
    align: "right",
    headerClassName: "text-right",
    render: (row) => `₹${row.amount.toLocaleString("en-IN")}`,
  },
];

/** Recent transactions table for the dashboard. */
export function RecentTransactions() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="text-base font-semibold">Recent Transactions</h2>
        <span className="text-xs text-muted-foreground">mock data</span>
      </div>
      <DataTable data={recentTransactions} columns={columns} rowKey={(row) => row.id} />
    </div>
  );
}