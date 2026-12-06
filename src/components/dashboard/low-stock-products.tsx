"use client";
import * as React from "react";

import { Badge } from "@/components/ui/badge";
import { DataTable, type Column } from "@/components/shared/data-table";
import { lowStockProducts } from "@/lib/data";
import type { Product } from "@/types";
import { cn } from "cn";

const columns: Column<Product>[] = [
  { key: "name", header: "Product", render: (row) => <span className="font-medium">{row.name}</span> },
  { key: "sku", header: "SKU" },
  { key: "stock", header: "Stock" },
  {
    key: "reorderLevel",
    header: "Reorder at",
    align: "right",
    headerClassName: "text-right",
  },
];

/** Low-stock products table for the dashboard. */
export function LowStockProducts() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="text-base font-semibold">Low Stock Products</h2>
        <Badge variant="outline" className={cn("border-transparent bg-destructive/10 text-destructive")}>
          {lowStockProducts.length} items
        </Badge>
      </div>
      <DataTable data={lowStockProducts} columns={columns} rowKey={(row) => row.id} />
    </div>
  );
}