import type { Metadata } from "next";
import { ReceiptText } from "lucide-react";

import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Invoices" };

export default function InvoicesPage() {
  return (
    <ModulePlaceholder
      title="Invoices"
      description="Generate, track and manage invoices, returns and refunds."
      icon={ReceiptText}
      features={[
        "Sales invoices",
        "Purchase invoices",
        "Invoice history",
        "Print and download",
        "Sales and purchase returns",
        "Refund tracking",
      ]}
    />
  );
}
