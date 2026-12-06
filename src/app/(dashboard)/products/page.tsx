import type { Metadata } from "next";

import { ProductsCatalog } from "@/components/modules/products-catalog";

export const metadata: Metadata = { title: "Products" };

export default function ProductsPage() {
  return <ProductsCatalog />;
}
