import type { Metadata } from "next";
import { BookOpen } from "lucide-react";

import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Ledger" };

export default function LedgerPage() {
  return (
    <ModulePlaceholder
      title="Ledger"
      description="Customer and supplier ledgers with payment history and running balances."
      icon={BookOpen}
      features={[
        "Customer ledger",
        "Supplier ledger",
        "Payment records",
        "Outstanding dues",
        "Running balance",
        "Date-range filters",
      ]}
    />
  );
}
