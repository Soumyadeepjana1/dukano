import type { Metadata } from "next";
import { FileText } from "lucide-react";

import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = {
  title: "Invoices",
};

export default function InvoicesPage() {
  return (
    <PlaceholderPage
      title="Invoices"
      description="Generate invoices, manage returns and track refunds."
      icon={FileText}
    />
  );
}
