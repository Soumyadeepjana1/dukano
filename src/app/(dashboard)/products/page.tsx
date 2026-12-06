import type { Metadata } from "next";
import { Package } from "lucide-react";

import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Products" };

export default function ProductsPage() {
  return (
    <ModulePlaceholder
      title="Products"
      description="Manage your product catalogue, categories, pricing, SKUs and barcodes."
      icon={Package}
      features={[
        "Create, edit and archive products",
        "Categories and subcategories",
        "SKU and barcode management",
        "Pricing, tax and product variants",
        "Search, filters and sorting",
        "Grid and list layouts",
      ]}
    />
  );
}
