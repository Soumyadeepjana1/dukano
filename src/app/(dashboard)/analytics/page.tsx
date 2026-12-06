import type { Metadata } from "next";
import { BarChart3 } from "lucide-react";

import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Analytics" };

export default function AnalyticsPage() {
  return (
    <ModulePlaceholder
      title="Analytics"
      description="Reports and insights across sales, profit, products and customers."
      icon={BarChart3}
      features={[
        "Sales reports",
        "Profit and expense analysis",
        "Product performance",
        "Customer analytics",
        "Inventory reports",
        "Date-range filters",
      ]}
    />
  );
}
