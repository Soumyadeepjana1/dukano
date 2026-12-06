import type { Metadata } from "next";
import { Wallet } from "lucide-react";

import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = {
  title: "Expenses",
};

export default function ExpensesPage() {
  return (
    <PlaceholderPage
      title="Expenses"
      description="Track business expenses and financial records."
      icon={Wallet}
    />
  );
}
