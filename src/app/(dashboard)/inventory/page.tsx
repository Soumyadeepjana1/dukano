import type { Metadata } from "next";
import { Boxes } from "lucide-react";

import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Inventory" };

export default function InventoryPage() {
  return (
    <ModulePlaceholder
      title="Inventory"
      description="Track stock levels, movements, low-stock alerts and inventory valuation."
      icon={Boxes}
      features={[
        "Real-time stock tracking",
        "Low-stock and out-of-stock alerts",
        "Stock adjustments and corrections",
        "Stock movement history",
        "Inventory valuation",
        "Reorder levels and recommendations",
      ]}
    />
  );
}
