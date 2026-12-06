import type { Metadata } from "next";
import { ShoppingBag } from "lucide-react";

import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = {
  title: "Purchases",
};

export default function PurchasesPage() {
  return (
    <PlaceholderPage
      title="Purchases"
      description="Purchase records, suppliers and supplier payments."
      icon={ShoppingBag}
    />
  );
}
