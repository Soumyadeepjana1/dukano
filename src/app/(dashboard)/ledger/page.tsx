import type { Metadata } from "next";
import { BookOpen } from "lucide-react";

import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = {
  title: "Ledger",
};

export default function LedgerPage() {
  return (
    <PlaceholderPage
      title="Ledger"
      description="Customer dues, supplier dues and payment history."
      icon={BookOpen}
    />
  );
}
