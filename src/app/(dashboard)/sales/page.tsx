import type { Metadata } from "next";
import { ShoppingCart } from "lucide-react";

import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = {
  title: "Sales & POS",
};

export default function SalesPage() {
  return (
    <PlaceholderPage
      title="Sales & POS"
      description="Billing, cart management, discounts, taxes and payments."
      icon={ShoppingCart}
    />
  );
}
