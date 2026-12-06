import type { Metadata } from "next";
import { Package } from "lucide-react";

import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = {
  title: "Products",
};

export default function ProductsPage() {
  return (
    <PlaceholderPage
      title="Products"
      description="Manage products, categories, pricing, SKUs and barcodes."
      icon={Package}
    />
  );
}
