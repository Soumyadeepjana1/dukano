import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Boxes,
  IndianRupee,
  PackagePlus,
  Plus,
  ReceiptText,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";

import { CategoryDonut } from "@/components/dashboard/category-donut";
import { SalesChart } from "@/components/dashboard/sales-chart";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Badge, statusVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { products, transactions, type Transaction } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

const quickActions = [
  { label: "New Sale", icon: ShoppingCart, href: "/sales", tone: "bg-brand-light text-[#8a6d00]" },
  { label: "Add Product", icon: PackagePlus, href: "/products", tone: "bg-teal/10 text-teal" },
  { label: "Customers", icon: Users, href: "/customers", tone: "bg-success/10 text-success" },
  { label: "Expenses", icon: Wallet, href: "/expenses", tone: "bg-orange/15 text-[#b96a1f]" },
  { label: "Invoices", icon: ReceiptText, href: "/invoices", tone: "bg-[#7C6BFF]/10 text-[#7C6BFF]" },
];

const columns: DataTableColumn<Transaction>[] = [
  {
    key: "customer",
    header: "Customer",
    render: (row) => (
      <span className="font-semibold text-ink">{row.customer}</span>
    ),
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
    key: "method",
    header: "Method",
    render: (row) => <Badge variant="secondary">{row.method}</Badge>,
  },
  {
    key: "status",
    header: "Status",
    render: (row) => (
      <Badge variant={statusVariant(row.status)}>{row.status}</Badge>
    ),
  },
  {
    key: "time",
    header: "Time",
    align: "right",
    render: (row) => <span className="text-ink-soft">{row.time}</span>,
  },
];

export default function DashboardPage() {
  const lowStock = products.filter((product) => product.status !== "in-stock");

  return (
    <PageContainer>
      <PageHeader
        title="Dashboard"
        description="Welcome back, Soumya — here is how your shop is performing today."
        breadcrumb="Overview / Dashboard"
        actions={
          <>
            <Badge variant="secondary">Sample data</Badge>
            <Button asChild>
              <Link href="/sales">
                <Plus /> New Sale
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Sales"
          value={formatCurrency(184400)}
          change={12.5}
          hint="vs last week"
          icon={IndianRupee}
          tone="brand"
        />
        <StatCard
          title="Total Profit"
          value={formatCurrency(46200)}
          change={8.2}
          hint="vs last week"
          icon={TrendingUp}
          tone="success"
        />
        <StatCard
          title="Total Expenses"
          value={formatCurrency(31200)}
          change={-4.1}
          hint="vs last week"
          icon={Wallet}
          tone="orange"
        />
        <StatCard
          title="Stock Value"
          value={formatCurrency(248600)}
          change={3.6}
          hint="across 12 products"
          icon={Boxes}
          tone="teal"
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-start justify-between">
            <div>
              <CardTitle>Sales overview</CardTitle>
              <CardDescription>Daily sales for the last 7 days</CardDescription>
            </div>
            <Badge variant="success">+12.5%</Badge>
          </CardHeader>
          <CardContent>
            <SalesChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sales by category</CardTitle>
            <CardDescription>Share of revenue this week</CardDescription>
          </CardHeader>
          <CardContent>
            <CategoryDonut />
          </CardContent>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Quick actions</CardTitle>
            <CardDescription>Jump straight into common tasks</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="flex flex-col items-start gap-3 rounded-md border border-line bg-canvas p-3.5 transition-colors hover:border-brand hover:bg-brand-light/40 dark:hover:bg-white/5"
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-sm ${action.tone}`}
                >
                  <action.icon className="h-5 w-5" />
                </span>
                <span className="text-[13px] font-semibold text-ink">
                  {action.label}
                </span>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Recent transactions</CardTitle>
              <CardDescription>Latest sales activity</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/invoices">
                View all <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <DataTable
              columns={columns}
              data={transactions}
              getRowKey={(row) => row.id}
              className="rounded-none border-x-0 border-b-0 shadow-none"
            />
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <CardTitle>Low stock alerts</CardTitle>
                <CardDescription>Reorder these products soon</CardDescription>
              </div>
              <AlertTriangle className="h-5 w-5 text-orange" />
            </CardHeader>
            <CardContent className="space-y-2.5">
              {lowStock.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-3 rounded-sm border border-line bg-canvas p-2.5"
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-lg"
                    style={{ backgroundColor: product.tint }}
                  >
                    {product.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] font-semibold text-ink">
                      {product.name}
                    </p>
                    <p className="text-[11px] text-ink-soft">
                      {product.stock} {product.unit} left
                    </p>
                  </div>
                  <Badge variant={statusVariant(product.status)}>
                    {product.status === "out-of-stock" ? "Out" : "Low"}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-0 bg-[#202124] text-white dark:bg-[#181b21]">
            <CardContent className="p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-brand text-[#202124]">
                <Sparkles className="h-5 w-5" />
              </span>
              <h3 className="mt-3 text-[15px] font-bold">
                DUKANO AI insight
              </h3>
              <p className="mt-1 text-[12px] leading-relaxed text-white/70">
                Your weekend sales are up 18%. Consider restocking Maggi and
                Surf Excel before the weekend rush.
              </p>
              <Button
                asChild
                variant="secondary"
                size="sm"
                className="mt-4 bg-brand text-[#202124] hover:bg-brand-dark dark:bg-brand dark:text-[#202124]"
              >
                <Link href="/ai">
                  Ask DUKANO AI <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
}
