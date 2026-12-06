import type { Metadata } from "next";
import { Users } from "lucide-react";

import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Customers" };

export default function CustomersPage() {
  return (
    <ModulePlaceholder
      title="Customers"
      description="Manage customer profiles, purchase history, outstanding dues and loyalty points."
      icon={Users}
      features={[
        "Customer profiles and contacts",
        "Purchase history",
        "Outstanding dues and collections",
        "Payment records",
        "Loyalty points",
        "Search and filters",
      ]}
    />
  );
}
