import type { Metadata } from "next";
import { Truck } from "lucide-react";

import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Purchases" };

export default function PurchasesPage() {
  return (
    <ModulePlaceholder
      title="Purchases"
      description="Record purchases, purchase orders and stock intake from suppliers."
      icon={Truck}
      features={[
        "Purchase orders",
        "Purchase records",
        "Automatic stock updates",
        "Supplier payments",
        "Purchase history",
        "Outstanding balances",
      ]}
    />
  );
}
