"use client";

import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowUpRight,
  Download,
  IndianRupee,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  cashFlowForecast,
  categoryProfitability,
  payablesAging,
  productProfitability,
  receivablesAging,
} from "@/lib/advanced-data";
import { formatCurrency } from "@/lib/utils";

type ProfitRow = (typeof productProfitability)[number];

const profitColumns: DataTableColumn<ProfitRow>[] = [
  {
    key: "name",
    header: "Product",
    render: (row) => <span className="font-semibold text-ink">{row.name}</span>,
  },
  {
    key: "revenue",
    header: "Revenue",
    align: "right",
    render: (row) => (
      <span className="text-ink">{formatCurrency(row.revenue)}</span>
    ),
  },
  {
    key: "cost",
    header: "Cost",
    align: "right",
    render: (row) => (
      <span className="text-ink-soft">{formatCurrency(row.cost)}</span>
    ),
  },
  {
    key: "margin",
    header: "Margin",
    align: "right",
    render: (row) => (
      <span className="font-bold text-success">
        {formatCurrency(row.margin)}
      </span>
    ),
  },
  {
    key: "marginPct",
    header: "Margin %",
    align: "right",
    render: (row) => <Badge variant="success">{row.marginPct}%</Badge>,
  },
];

function AgingCard({
  title,
  data,
  tone,
}: {
  title: string;
  data: { bucket: string; amount: number; count: number }[];
  tone: string;
}) {
  const max = Math.max(...data.map((item) => item.amount), 1);
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>Ageing of balances</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {data.map((item) => (
          <div key={item.bucket}>
            <div className="mb-1 flex items-center justify-between text-[12px]">
              <span className="text-ink-soft">
                {item.bucket} · {item.count}
              </span>
              <span className="font-semibold text-ink">
                {formatCurrency(item.amount)}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.max(4, (item.amount / max) * 100)}%`,
                  backgroundColor: tone,
                }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function FinanceView() {
  return (
    <PageContainer>
      <PageHeader
        title="Financial Intelligence"
        description="Cash-flow, ageing and profitability — clearly separated from actuals."
        breadcrumb="Operations / Finance"
        actions={
          <>
            <Badge variant="warning">Estimates included</Badge>
            <Button variant="outline">
              <Download /> Export tax data
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Revenue"
          value={formatCurrency(184400)}
          change={12.5}
          hint="this month"
          icon={IndianRupee}
          tone="brand"
        />
        <StatCard
          title="Gross profit"
          value={formatCurrency(46200)}
          change={8.2}
          hint="25.1% margin"
          icon={TrendingUp}
          tone="success"
        />
        <StatCard
          title="Receivables"
          value={formatCurrency(4890)}
          change={-2.1}
          hint="customer dues"
          icon={ArrowDownLeft}
          tone="teal"
        />
        <StatCard
          title="Payables"
          value={formatCurrency(25200)}
          change={3.4}
          hint="supplier dues"
          icon={ArrowUpRight}
          tone="orange"
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Cash-flow forecast</CardTitle>
            <CardDescription>
              Projected inflow and outflow for the next 4 weeks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={cashFlowForecast}
                  margin={{ top: 8, right: 6, left: -10, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="4 6"
                    vertical={false}
                    stroke="var(--line)"
                  />
                  <XAxis
                    dataKey="period"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "var(--ink-soft)", fontSize: 11 }}
                    dy={8}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "var(--ink-soft)", fontSize: 11 }}
                    tickFormatter={(value: number) =>
                      `${Math.round(value / 1000)}k`
                    }
                  />
                  <Tooltip
                    formatter={(value: number) => formatCurrency(value)}
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid var(--line)",
                      background: "var(--surface)",
                      fontSize: 12,
                    }}
                  />
                  <Legend
                    iconType="circle"
                    wrapperStyle={{ fontSize: 11 }}
                  />
                  <Bar
                    dataKey="inflow"
                    name="Inflow"
                    fill="#168A55"
                    radius={[6, 6, 0, 0]}
                  />
                  <Bar
                    dataKey="outflow"
                    name="Outflow"
                    fill="#D94B4B"
                    radius={[6, 6, 0, 0]}
                  />
                  <Bar
                    dataKey="net"
                    name="Net"
                    fill="#F9C80E"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Profit & loss</CardTitle>
            <CardDescription>This month · actuals</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-[13px]">
            {[
              ["Revenue", 184400, "text-ink"],
              ["Cost of goods", -138200, "text-ink-soft"],
              ["Gross profit", 46200, "text-success font-bold"],
              ["Operating expenses", -31200, "text-ink-soft"],
              ["Net profit (est.)", 15000, "text-ink font-extrabold"],
            ].map(([label, value, className]) => (
              <div
                key={String(label)}
                className="flex items-center justify-between border-b border-dashed border-line pb-1.5 last:border-0"
              >
                <span className="text-ink-soft">{label}</span>
                <span className={className as string}>
                  {formatCurrency(Number(value))}
                </span>
              </div>
            ))}
            <p className="pt-1 text-[10px] text-ink-soft">
              Net profit is an estimate based on recorded transactions.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <AgingCard title="Receivables ageing" data={receivablesAging} tone="#16A6A1" />
        <AgingCard title="Payables ageing" data={payablesAging} tone="#F2994A" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Product-wise profitability</CardTitle>
            <CardDescription>Top products by margin</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <DataTable
              columns={profitColumns}
              data={productProfitability}
              getRowKey={(row) => row.name}
              className="rounded-none border-x-0 border-b-0 shadow-none"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Category profitability</CardTitle>
            <CardDescription>Margin % by category</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {categoryProfitability.map((item) => (
              <div key={item.name}>
                <div className="mb-1 flex items-center justify-between text-[12px]">
                  <span className="text-ink-soft">{item.name}</span>
                  <span className="font-semibold text-ink">
                    {item.marginPct}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-brand"
                    style={{ width: `${item.marginPct * 3}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-4 border-orange/40 bg-orange/5">
        <CardContent className="flex items-start gap-3 p-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-orange/15 text-[#b96a1f]">
            <AlertTriangle className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[13px] font-bold text-ink">
              Expense anomaly detected
            </p>
            <p className="text-[12px] text-ink-soft">
              Electricity expense is 42% above your 3-month average. Review it
              in the Automation approval queue.
            </p>
          </div>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
