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

import { weeklySales } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value?: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-sm border border-line bg-surface px-3 py-2 shadow-card">
      <p className="text-[11px] font-semibold text-ink-soft">{label}</p>
      <p className="text-sm font-extrabold text-ink">
        {formatCurrency(Number(payload[0]?.value ?? 0))}
      </p>
    </div>
  );
}

export function SalesChart() {
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={weeklySales}
          margin={{ top: 10, right: 6, left: -18, bottom: 0 }}
        >
          <defs>
            <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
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
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--ink-soft)", fontSize: 11, fontWeight: 600 }}
            dy={8}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--ink-soft)", fontSize: 11 }}
            tickFormatter={(value: number) => `${Math.round(value / 1000)}k`}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ stroke: "#F9C80E" }} />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#E6B800"
            strokeWidth={2.5}
            fill="url(#salesFill)"
            dot={{ r: 3, fill: "#F9C80E", strokeWidth: 2, stroke: "#fff" }}
            activeDot={{ r: 5, fill: "#F9C80E", stroke: "#202124" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
