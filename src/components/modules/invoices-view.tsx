"use client";

import * as React from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  Plus,
  ReceiptText,
} from "lucide-react";

import { Badge, statusVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { StatCard } from "@/components/shared/stat-card";
import { invoices, type Invoice } from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";

type Filter = "All" | Invoice["status"];

const columns: DataTableColumn<Invoice>[] = [
  {
    key: "number",
    header: "Invoice",
    render: (row) => (
      <span className="font-semibold text-ink">{row.number}</span>
    ),
  },
  {
    key: "customer",
    header: "Customer",
    render: (row) => <span className="text-ink">{row.customer}</span>,
  },
  {
    key: "date",
    header: "Date",
    render: (row) => <span className="text-ink-soft">{row.date}</span>,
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
    key: "status",
    header: "Status",
    align: "right",
    render: (row) => (
      <Badge variant={statusVariant(row.status)}>{row.status}</Badge>
    ),
  },
  {
    key: "action",
    header: "",
    align: "right",
    render: () => (
      <Button variant="ghost" size="icon" aria-label="Download invoice">
        <Download className="h-4 w-4" />
      </Button>
    ),
  },
];

export function InvoicesView() {
  const [filter, setFilter] = React.useState<Filter>("All");
  const [query, setQuery] = React.useState("");

  const filtered = invoices.filter((invoice) => {
    const matchesFilter = filter === "All" || invoice.status === filter;
    const matchesQuery =
      invoice.number.toLowerCase().includes(query.toLowerCase()) ||
      invoice.customer.toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  const total = invoices.reduce((sum, invoice) => sum + invoice.amount, 0);
  const paid = invoices
    .filter((invoice) => invoice.status === "Paid")
    .reduce((sum, invoice) => sum + invoice.amount, 0);
  const pending = invoices
    .filter((invoice) => invoice.status === "Pending")
    .reduce((sum, invoice) => sum + invoice.amount, 0);
  const overdue = invoices
    .filter((invoice) => invoice.status === "Overdue")
    .reduce((sum, invoice) => sum + invoice.amount, 0);

  const filters: Filter[] = ["All", "Paid", "Pending", "Overdue"];

  return (
    <PageContainer>
      <PageHeader
        title="Invoices"
        description="Generate, track and reconcile every invoice and return."
        breadcrumb="Sales / Invoices"
        actions={
          <Button>
            <Plus /> New invoice
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total invoiced"
          value={formatCurrency(total)}
          hint="this period"
          icon={ReceiptText}
          tone="brand"
        />
        <StatCard
          title="Paid"
          value={formatCurrency(paid)}
          hint="collected"
          icon={CheckCircle2}
          tone="success"
        />
        <StatCard
          title="Pending"
          value={formatCurrency(pending)}
          hint="awaiting payment"
          icon={Clock}
          tone="orange"
        />
        <StatCard
          title="Overdue"
          value={formatCurrency(overdue)}
          hint="needs follow-up"
          icon={AlertCircle}
          tone="danger"
        />
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1.5">
          {filters.map((option) => (
            <button
              key={option}
              onClick={() => setFilter(option)}
              className={cn(
                "rounded-full border px-3.5 py-2 text-[12px] font-semibold transition-colors",
                filter === option
                  ? "border-brand bg-brand-light text-[#8a6d00]"
                  : "border-line bg-surface text-ink-soft hover:border-brand/50",
              )}
            >
              {option}
            </button>
          ))}
        </div>
        <SearchInput
          placeholder="Search invoices..."
          value={query}
          onChange={setQuery}
          className="sm:max-w-xs"
        />
      </div>

      <div className="mt-3">
        <DataTable
          columns={columns}
          data={filtered}
          getRowKey={(row) => row.id}
          emptyState={
            <div className="rounded-md border border-dashed border-line bg-surface py-14 text-center text-[13px] text-ink-soft">
              No invoices match this filter.
            </div>
          }
        />
      </div>
    </PageContainer>
  );
}
