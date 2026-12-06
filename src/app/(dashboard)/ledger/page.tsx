import type { Metadata } from "next";
import { ArrowDownLeft, ArrowUpRight, BookOpen, Scale } from "lucide-react";

import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ledgerEntries, type LedgerEntry } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export const metadata: Metadata = { title: "Ledger" };

const columns: DataTableColumn<LedgerEntry>[] = [
  {
    key: "party",
    header: "Party",
    render: (row) => (
      <span className="font-semibold text-ink">{row.party}</span>
    ),
  },
  {
    key: "debit",
    header: "Debit",
    align: "right",
    render: (row) => (
      <span className="text-ink-soft">
        {row.debit ? formatCurrency(row.debit) : "—"}
      </span>
    ),
  },
  {
    key: "credit",
    header: "Credit",
    align: "right",
    render: (row) => (
      <span className="text-ink-soft">
        {row.credit ? formatCurrency(row.credit) : "—"}
      </span>
    ),
  },
  {
    key: "balance",
    header: "Balance",
    align: "right",
    render: (row) => (
      <span className="font-bold text-ink">{formatCurrency(row.balance)}</span>
    ),
  },
  {
    key: "date",
    header: "Date",
    align: "right",
    render: (row) => <span className="text-ink-soft">{row.date}</span>,
  },
];

export default function LedgerPage() {
  const customerEntries = ledgerEntries.filter(
    (entry) => entry.type === "Customer",
  );
  const supplierEntries = ledgerEntries.filter(
    (entry) => entry.type === "Supplier",
  );

  const receivable = customerEntries.reduce(
    (sum, entry) => sum + entry.balance,
    0,
  );
  const payable = supplierEntries.reduce((sum, entry) => sum + entry.balance, 0);

  return (
    <PageContainer>
      <PageHeader
        title="Ledger"
        description="A clear record of who owes you and whom you owe."
        breadcrumb="Operations / Ledger"
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Receivable"
          value={formatCurrency(receivable)}
          hint="from customers"
          icon={ArrowDownLeft}
          tone="success"
        />
        <StatCard
          title="Payable"
          value={formatCurrency(payable)}
          hint="to suppliers"
          icon={ArrowUpRight}
          tone="danger"
        />
        <StatCard
          title="Net balance"
          value={formatCurrency(receivable - payable)}
          hint="receivable − payable"
          icon={Scale}
          tone="brand"
        />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center gap-2">
            <BookOpen className="h-4 w-4 text-success" />
            <CardTitle>Customer ledger</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <DataTable
              columns={columns}
              data={customerEntries}
              getRowKey={(row) => row.id}
              className="rounded-none border-x-0 border-b-0 shadow-none"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center gap-2">
            <BookOpen className="h-4 w-4 text-danger" />
            <CardTitle>Supplier ledger</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <DataTable
              columns={columns}
              data={supplierEntries}
              getRowKey={(row) => row.id}
              className="rounded-none border-x-0 border-b-0 shadow-none"
            />
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
