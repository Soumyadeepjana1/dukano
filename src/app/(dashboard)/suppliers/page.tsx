import type { Metadata } from "next";
import { Factory } from "lucide-react";

import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Suppliers" };

export default function SuppliersPage() {
  return (
    <ModulePlaceholder
      title="Suppliers"
      description="Maintain supplier records, contact details and outstanding balances."
      icon={Factory}
      features={[
        "Supplier records and contacts",
        "Outstanding balances",
        "Purchase history",
        "Payment tracking",
        "Supplier ledger",
        "Contact management",
      ]}
    />
  );
}
