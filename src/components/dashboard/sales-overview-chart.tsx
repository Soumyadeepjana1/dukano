"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { salesOverview } from "@/lib/data";

const axisStyle = { fontSize: 12 } as const;

/** Sales vs profit area chart for the dashboard overview. */
export function SalesOverviewChart() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base font-semibold">Sales Overview</CardTitle>
        <span className="text-xs text-muted-foreground">
          Last 7 days · mock data
        </span>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={salesOverview}
              margin={{ top: 8, right: 8, bottom: 0, left: -12 }}
              aria-label="Sales and profit over the last 7 days"
            >
              <defs>
                <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="profitFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="date" tickLine={false} axisLine={false} tick={axisStyle} />
              <YAxis tickLine={false} axisLine={false} tick={axisStyle} width={60} />
              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid var(--border)",
                  background: "var(--popover)",
                  fontSize: 12,
                }}
                formatter={(value) => `₹${Number(value).toLocaleString("en-IN")}`}
              />
              <Area
                type="monotone"
                dataKey="sales"
                name="Sales"
                stroke="var(--chart-1)"
                strokeWidth={2}
                fill="url(#salesFill)"
              />
              <Area
                type="monotone"
                dataKey="profit"
                name="Profit"
                stroke="var(--chart-2)"
                strokeWidth={2}
                fill="url(#profitFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}