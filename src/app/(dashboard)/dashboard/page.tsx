import type { Metadata } from "next";
import {
  Banknote,
  Boxes,
  PackagePlus,
  Plus,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import { LowStockProducts } from "@/components/dashboard/low-stock-products";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { RecentTransactions } from "@/components/dashboard/recent-transactions";
import { SalesOverviewChart } from "@/components/dashboard/sales-overview-chart";
import { PageHeader } from "@/components/shared/page-header";
import { PageContainer } from "@/components/shared/page-container";
import { StatCard } from "@/components/shared/stat-card";
import { Button } from "@/components/ui/button";
import { dashboardStats } from "@/lib/data";

export const metadata: Metadata = {
  title: "Dashboard",
};

/* Mock data contract: dashboardStats drives label/value/change; icons are keyed by label. */
const statIcons: Record<string, LucideIcon> = {
  "Total Sales": PackagePlus,
  "Total Profit": TrendingUp,
  "Total Expenses": Banknote,
  "Stock Value": Boxes,
};

export default function DashboardPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Dashboard"
        description="Welcome back. Here's what's happening at Main Branch today."
        actions={
          <Button asChild>
            <a href="/sales">
              <Plus className="size-4" />
              New Sale
            </a>
          </Button>
        }
      />

      {/* Metric cards */}
      <section
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Business metrics"
      >
        {dashboardStats.map((stat) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            change={stat.change}
            trend={stat.trend}
            icon={statIcons[stat.label] ?? Boxes}
          />
        ))}
      </section>

      {/* Chart + quick actions */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <SalesOverviewChart />
        </div>
        <QuickActions />
      </section>

      {/* Tables */}
      <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <RecentTransactions />
        <LowStockProducts />
      </section>
    </PageContainer>
  );
}