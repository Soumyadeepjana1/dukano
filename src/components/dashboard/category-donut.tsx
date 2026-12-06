"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { categorySplit } from "@/lib/data";

function SplitTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { name?: string; value?: number }[];
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-sm border border-line bg-surface px-3 py-2 shadow-card">
      <p className="text-[11px] font-semibold text-ink-soft">
        {payload[0]?.name}
      </p>
      <p className="text-sm font-extrabold text-ink">{payload[0]?.value}%</p>
    </div>
  );
}

export function CategoryDonut() {
  return (
    <div className="flex items-center gap-4">
      <div className="h-[150px] w-[150px] shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categorySplit}
              dataKey="value"
              nameKey="name"
              innerRadius={44}
              outerRadius={68}
              paddingAngle={3}
              strokeWidth={0}
            >
              {categorySplit.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<SplitTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="min-w-0 flex-1 space-y-2">
        {categorySplit.map((item) => (
          <li
            key={item.name}
            className="flex items-center justify-between gap-2 text-[12px]"
          >
            <span className="flex items-center gap-2 text-ink-soft">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {item.name}
            </span>
            <span className="font-bold text-ink">{item.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
