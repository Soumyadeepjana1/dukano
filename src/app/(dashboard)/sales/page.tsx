import type { Metadata } from "next";
import { ShoppingCart } from "lucide-react";

import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Sales & POS" };

export default function SalesPage() {
  return (
    <ModulePlaceholder
      title="Sales & POS"
      description="Fast retail billing with cart, discounts, taxes and multiple payment methods."
      icon={ShoppingCart}
      features={[
        "Product search and barcode lookup",
        "Shopping cart and quantity controls",
        "Discounts and tax calculations",
        "Cash, UPI and card payments",
        "Checkout and receipt generation",
        "Sales history and refunds",
      ]}
    />
  );
}
