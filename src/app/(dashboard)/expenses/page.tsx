import type { Metadata } from "next";
import { Wallet } from "lucide-react";

import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Expenses" };

export default function ExpensesPage() {
  return (
    <ModulePlaceholder
      title="Expenses"
      description="Record and categorise business expenses to understand where money goes."
      icon={Wallet}
      features={[
        "Record business expenses",
        "Expense categories",
        "Daily and monthly reports",
        "Income vs expenditure",
        "Payment history",
        "Financial summaries",
      ]}
    />
  );
}
