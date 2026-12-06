import type { Metadata } from "next";
import { BarChart3 } from "lucide-react";

import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = {
  title: "Analytics",
};

export default function AnalyticsPage() {
  return (
    <PlaceholderPage
      title="Analytics"
      description="Sales reports, profit analysis and product performance."
      icon={BarChart3}
    />
  );
}
