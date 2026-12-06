import type { Metadata } from "next";
import { IndianRupee, Plus, Wallet } from "lucide-react";

import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  expenseBreakdown,
  expenses,
  type Expense,
} from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export const metadata: Metadata = { title: "Expenses" };

const columns: DataTableColumn<Expense>[] = [
  {
    key: "title",
    header: "Expense",
    render: (row) => (
      <div className="flex items-center gap-2.5">
        <span
          className="flex h-8 w-8 items-center justify-center rounded-sm text-base"
          style={{ backgroundColor: row.tint }}
        >
          {row.emoji}
        </span>
        <span className="font-semibold text-ink">{row.title}</span>
      </div>
    ),
  },
  {
    key: "category",
    header: "Category",
    render: (row) => <Badge variant="secondary">{row.category}</Badge>,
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
];

export default function ExpensesPage() {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const maxBreakdown = Math.max(...expenseBreakdown.map((item) => item.value));

  return (
    <PageContainer>
      <PageHeader
        title="Expenses"
        description="Understand where your money goes and keep spending in control."
        breadcrumb="Operations / Expenses"
        actions={
          <Button>
            <Plus /> Add expense
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total expenses"
          value={formatCurrency(total)}
          change={-4.1}
          hint="this month"
          icon={Wallet}
          tone="orange"
        />
        <StatCard
          title="Rent"
          value={formatCurrency(25000)}
          hint="fixed monthly"
          icon={IndianRupee}
          tone="brand"
        />
        <StatCard
          title="Salaries"
          value={formatCurrency(14000)}
          hint="this month"
          icon={IndianRupee}
          tone="teal"
        />
        <StatCard
          title="Other costs"
          value={formatCurrency(total - 39000)}
          hint="utilities & supplies"
          icon={IndianRupee}
          tone="purple"
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent expenses</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <DataTable
              columns={columns}
              data={expenses}
              getRowKey={(row) => row.id}
              className="rounded-none border-x-0 border-b-0 shadow-none"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {expenseBreakdown.map((item) => (
              <div key={item.name}>
                <div className="mb-1 flex items-center justify-between text-[12px]">
                  <span className="text-ink-soft">{item.name}</span>
                  <span className="font-semibold text-ink">
                    {formatCurrency(item.value)}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.round((item.value / maxBreakdown) * 100)}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
