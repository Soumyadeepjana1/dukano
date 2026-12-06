"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  IndianRupee,
  Radar,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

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
  monthlySales,
  products,
  suppliers,
  topProducts,
  weeklySales,
} from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";

type Period = "today" | "week" | "month";

const datasets: Record<Period, { label: string; sales: number }[]> = {
  today: [
    { label: "9a", sales: 2400 },
    { label: "11a", sales: 5200 },
    { label: "1p", sales: 3800 },
    { label: "3p", sales: 6100 },
    { label: "5p", sales: 7400 },
    { label: "7p", sales: 9200 },
    { label: "9p", sales: 6800 },
  ],
  week: weeklySales.map((item) => ({ label: item.day, sales: item.value })),
  month: monthlySales.map((item) => ({
    label: item.month,
    sales: item.sales,
  })),
};

const alerts = [
  {
    title: "3 products are below reorder level",
    detail: "Maggi, Surf Excel and Dettol Handwash",
    tone: "bg-orange/15 text-[#b96a1f]",
    time: "12 min ago",
  },
  {
    title: "Invoice DUK-INV-2038 is overdue",
    detail: "Vikram Singh · ₹2,180 pending",
    tone: "bg-danger/10 text-danger",
    time: "1 hour ago",
  },
  {
    title: "Electricity expense up 42%",
    detail: "Automation flagged an anomaly for review",
    tone: "bg-brand-light text-[#8a6d00]",
    time: "3 hours ago",
  },
];

const recommendations = [
  "Restock Maggi and Surf Excel before the weekend rush.",
  "Follow up with Amit Patel — ₹3,200 overdue for 22 days.",
  "Enable the supplier payment reminder automation.",
];

const staffActivity = [
  { name: "Ramesh Kumar", action: "Closed shift · ₹12,400", time: "8:42 PM" },
  { name: "Anita Desai", action: "Billed 24 sales", time: "6:10 PM" },
  { name: "Suresh Yadav", action: "Added 60 units stock", time: "4:05 PM" },
];

const slowMovers = products
  .filter((product) => product.stock > 40)
  .slice(0, 4);

export function CommandCentreView() {
  const [period, setPeriod] = React.useState<Period>("week");
  const data = datasets[period];

  const periods: { id: Period; label: string }[] = [
    { id: "today", label: "Today" },
    { id: "week", label: "Week" },
    { id: "month", label: "Month" },
  ];

  return (
    <PageContainer>
      <PageHeader
        title="Business Command Centre"
        description="One control tower for performance, cash, stock and your team."
        breadcrumb="Overview / Command Centre"
        actions={
          <>
            <Badge variant="success">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
              Live
            </Badge>
            <div className="flex rounded-md border border-line bg-surface p-0.5">
              {periods.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setPeriod(option.id)}
                  className={cn(
                    "rounded-sm px-3 py-1.5 text-[12px] font-semibold transition-colors",
                    period === option.id
                      ? "bg-brand-light text-[#8a6d00]"
                      : "text-ink-soft hover:text-ink",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Today's sales"
          value={formatCurrency(18400)}
          change={12.5}
          hint="vs yesterday"
          icon={IndianRupee}
          tone="brand"
        />
        <StatCard
          title="Cash position"
          value={formatCurrency(63400)}
          change={6.4}
          hint="net this week"
          icon={Wallet}
          tone="success"
        />
        <StatCard
          title="Outstanding"
          value={formatCurrency(4890)}
          change={-2.1}
          hint="customer dues"
          icon={Users}
          tone="orange"
        />
        <StatCard
          title="Stock health"
          value="82%"
          change={1.2}
          hint="3 low · 1 out"
          icon={Boxes}
          tone="teal"
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-start justify-between">
            <div>
              <CardTitle>Performance overview</CardTitle>
              <CardDescription>
                Sales trend for the selected period
              </CardDescription>
            </div>
            <Badge variant="success">+12.5%</Badge>
          </CardHeader>
          <CardContent>
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={data}
                  margin={{ top: 8, right: 6, left: -14, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="ccFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F9C80E" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#F9C80E" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="4 6"
                    vertical={false}
                    stroke="var(--line)"
                  />
                  <XAxis
                    dataKey="label"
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
                  <Area
                    type="monotone"
                    dataKey="sales"
                    name="Sales"
                    stroke="#E6B800"
                    strokeWidth={2.5}
                    fill="url(#ccFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cash position</CardTitle>
            <CardDescription>Money in vs money out</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="mb-1 flex items-center justify-between text-[12px]">
                <span className="text-ink-soft">Cash in</span>
                <span className="font-bold text-success">
                  {formatCurrency(184400)}
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                <div className="h-full w-[86%] rounded-full bg-success" />
              </div>
            </div>
            <div>
              <div className="mb-1 flex items-center justify-between text-[12px]">
                <span className="text-ink-soft">Cash out</span>
                <span className="font-bold text-danger">
                  {formatCurrency(121000)}
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                <div className="h-full w-[58%] rounded-full bg-danger" />
              </div>
            </div>
            <div className="rounded-sm bg-canvas p-3">
              <p className="text-[11px] text-ink-soft">Projected next week</p>
              <p className="text-xl font-extrabold text-ink">
                +{formatCurrency(74000)}
              </p>
            </div>
            <Button asChild variant="outline" className="w-full">
              <Link href="/finance">
                Open finance <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Business alerts</CardTitle>
              <CardDescription>What needs your attention</CardDescription>
            </div>
            <AlertTriangle className="h-5 w-5 text-orange" />
          </CardHeader>
          <CardContent className="space-y-2.5">
            {alerts.map((alert) => (
              <div
                key={alert.title}
                className="flex items-center gap-3 rounded-sm border border-line bg-canvas p-3"
              >
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-sm",
                    alert.tone,
                  )}
                >
                  <AlertTriangle className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-ink">
                    {alert.title}
                  </p>
                  <p className="truncate text-[11px] text-ink-soft">
                    {alert.detail}
                  </p>
                </div>
                <span className="shrink-0 text-[10px] text-ink-soft">
                  {alert.time}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-0 bg-[#202124] text-white dark:bg-[#181b21]">
          <CardContent className="p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-brand text-[#202124]">
              <Sparkles className="h-5 w-5" />
            </span>
            <h3 className="mt-3 text-[15px] font-bold">AI recommendations</h3>
            <ul className="mt-3 space-y-2.5">
              {recommendations.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[12px] text-white/75">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                  {item}
                </li>
              ))}
            </ul>
            <Button
              asChild
              size="sm"
              className="mt-4 bg-brand text-[#202124] hover:bg-brand-dark"
            >
              <Link href="/ai-agents">
                Open AI Agents <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Best sellers</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent className="space-y-2">
            {topProducts.slice(0, 4).map((product) => (
              <div
                key={product.name}
                className="flex items-center justify-between text-[12px]"
              >
                <span className="truncate text-ink-soft">{product.name}</span>
                <span className="font-bold text-ink">
                  {formatCurrency(product.revenue)}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Slow movers</CardTitle>
            <TrendingDown className="h-4 w-4 text-orange" />
          </CardHeader>
          <CardContent className="space-y-2">
            {slowMovers.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between text-[12px]"
              >
                <span className="truncate text-ink-soft">{product.name}</span>
                <span className="font-semibold text-ink">
                  {product.stock} left
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Upcoming payments</CardTitle>
            <Wallet className="h-4 w-4 text-danger" />
          </CardHeader>
          <CardContent className="space-y-2">
            {suppliers
              .filter((supplier) => supplier.outstanding > 0)
              .map((supplier) => (
                <div
                  key={supplier.id}
                  className="flex items-center justify-between text-[12px]"
                >
                  <span className="truncate text-ink-soft">
                    {supplier.name}
                  </span>
                  <span className="font-bold text-ink">
                    {formatCurrency(supplier.outstanding)}
                  </span>
                </div>
              ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Staff activity</CardTitle>
            <Users className="h-4 w-4 text-teal" />
          </CardHeader>
          <CardContent className="space-y-2.5">
            {staffActivity.map((activity) => (
              <div key={activity.name} className="text-[12px]">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-ink">{activity.name}</span>
                  <span className="text-[10px] text-ink-soft">
                    {activity.time}
                  </span>
                </div>
                <p className="text-[11px] text-ink-soft">{activity.action}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
