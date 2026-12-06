import type { Metadata } from "next";
import { Boxes } from "lucide-react";

import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = {
  title: "Inventory",
};

export default function InventoryPage() {
  return (
    <PlaceholderPage
      title="Inventory"
      description="Stock tracking, low-stock alerts, stock movements and reorder management."
      icon={Boxes}
    />
  );
}
