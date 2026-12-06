"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  IndianRupee,
  Percent,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";

import { CategoryDonut } from "@/components/dashboard/category-donut";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { monthlySales, topProducts } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

function MoneyTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name?: string; value?: number; color?: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-sm border border-line bg-surface px-3 py-2 shadow-card">
      <p className="text-[11px] font-semibold text-ink-soft">{label}</p>
      {payload.map((entry) => (
        <p
          key={entry.name}
          className="text-[12px] font-bold"
          style={{ color: entry.color }}
        >
          {entry.name}: {formatCurrency(Number(entry.value ?? 0))}
        </p>
      ))}
    </div>
  );
}

export function AnalyticsView() {
  return (
    <PageContainer>
      <PageHeader
        title="Analytics"
        description="Turn your business data into clear, actionable insights."
        breadcrumb="Insights / Analytics"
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
          title="Profit"
          value={formatCurrency(46200)}
          change={8.2}
          hint="this month"
          icon={TrendingUp}
          tone="success"
        />
        <StatCard
          title="Orders"
          value="1,284"
          change={6.1}
          hint="this month"
          icon={ShoppingBag}
          tone="teal"
        />
        <StatCard
          title="Avg. order value"
          value={formatCurrency(144)}
          change={3.4}
          hint="per sale"
          icon={Percent}
          tone="purple"
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Sales & profit trend</CardTitle>
            <CardDescription>Last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={monthlySales}
                  margin={{ top: 10, right: 6, left: -12, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F9C80E" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#F9C80E" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="profitFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#16A6A1" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#16A6A1" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="4 6"
                    vertical={false}
                    stroke="var(--line)"
                  />
                  <XAxis
                    dataKey="month"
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
                  <Tooltip content={<MoneyTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    name="Sales"
                    stroke="#E6B800"
                    strokeWidth={2.5}
                    fill="url(#revFill)"
                  />
                  <Area
                    type="monotone"
                    dataKey="profit"
                    name="Profit"
                    stroke="#16A6A1"
                    strokeWidth={2.5}
                    fill="url(#profitFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Category split</CardTitle>
            <CardDescription>Revenue share</CardDescription>
          </CardHeader>
          <CardContent>
            <CategoryDonut />
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top products</CardTitle>
            <CardDescription>By revenue this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={topProducts}
                  layout="vertical"
                  margin={{ top: 0, right: 12, left: 4, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="4 6"
                    horizontal={false}
                    stroke="var(--line)"
                  />
                  <XAxis
                    type="number"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "var(--ink-soft)", fontSize: 10 }}
                    tickFormatter={(value: number) =>
                      `${Math.round(value / 1000)}k`
                    }
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    width={96}
                    tick={{ fill: "var(--ink-soft)", fontSize: 11 }}
                  />
                  <Tooltip content={<MoneyTooltip />} />
                  <Bar dataKey="revenue" name="Revenue" radius={[0, 6, 6, 0]}>
                    {topProducts.map((product, index) => (
                      <Cell
                        key={product.name}
                        fill={index === 0 ? "#F9C80E" : "#E6B800"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top products detail</CardTitle>
            <CardDescription>Units sold and revenue</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {topProducts.map((product, index) => (
              <div
                key={product.name}
                className="flex items-center gap-3 rounded-sm border border-line bg-canvas p-2.5"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-light text-[12px] font-extrabold text-[#8a6d00]">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-semibold text-ink">
                    {product.name}
                  </p>
                  <p className="text-[11px] text-ink-soft">
                    {product.units} units sold
                  </p>
                </div>
                <span className="text-[13px] font-bold text-ink">
                  {formatCurrency(product.revenue)}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
