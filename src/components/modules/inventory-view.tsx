"use client";

import * as React from "react";
import {
  AlertTriangle,
  Boxes,
  IndianRupee,
  PackageX,
  RefreshCw,
  ShoppingCart,
} from "lucide-react";

import { Badge, statusVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { StatCard } from "@/components/shared/stat-card";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import {
  products,
  stockMovements,
  type Product,
  type StockMovement,
} from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";

type Tab = "overview" | "movements" | "reorder";

const movementTone: Record<StockMovement["type"], string> = {
  In: "bg-success/10 text-success",
  Out: "bg-danger/10 text-danger",
  Adjustment: "bg-orange/15 text-[#b96a1f]",
};

const columns: DataTableColumn<Product>[] = [
  {
    key: "product",
    header: "Product",
    render: (row) => (
      <div className="flex items-center gap-2.5">
        <span
          className="flex h-8 w-8 items-center justify-center rounded-sm text-base"
          style={{ backgroundColor: row.tint }}
        >
          {row.emoji}
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold text-ink">{row.name}</p>
          <p className="text-[11px] text-ink-soft">{row.sku}</p>
        </div>
      </div>
    ),
  },
  {
    key: "category",
    header: "Category",
    render: (row) => <span className="text-ink-soft">{row.category}</span>,
  },
  {
    key: "stock",
    header: "Stock",
    align: "right",
    render: (row) => (
      <span className="font-bold text-ink">
        {row.stock} {row.unit}
      </span>
    ),
  },
  {
    key: "value",
    header: "Stock value",
    align: "right",
    render: (row) => (
      <span className="font-semibold text-ink">
        {formatCurrency(row.cost * row.stock)}
      </span>
    ),
  },
  {
    key: "status",
    header: "Status",
    align: "right",
    render: (row) => (
      <Badge variant={statusVariant(row.status)}>
        {row.status === "in-stock"
          ? "In stock"
          : row.status === "low-stock"
            ? "Low"
            : "Out"}
      </Badge>
    ),
  },
];

const movementColumns: DataTableColumn<StockMovement>[] = [
  {
    key: "product",
    header: "Product",
    render: (row) => (
      <span className="font-semibold text-ink">{row.product}</span>
    ),
  },
  {
    key: "type",
    header: "Type",
    render: (row) => (
      <span
        className={cn(
          "inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold",
          movementTone[row.type],
        )}
      >
        {row.type}
      </span>
    ),
  },
  {
    key: "qty",
    header: "Quantity",
    align: "right",
    render: (row) => (
      <span
        className={cn(
          "font-bold",
          row.qty >= 0 ? "text-success" : "text-danger",
        )}
      >
        {row.qty > 0 ? "+" : ""}
        {row.qty}
      </span>
    ),
  },
  {
    key: "note",
    header: "Note",
    render: (row) => <span className="text-ink-soft">{row.note}</span>,
  },
  {
    key: "date",
    header: "Date",
    align: "right",
    render: (row) => <span className="text-ink-soft">{row.date}</span>,
  },
];

export function InventoryView() {
  const [tab, setTab] = React.useState<Tab>("overview");
  const [query, setQuery] = React.useState("");

  const lowStock = products.filter((product) => product.status === "low-stock");
  const outOfStock = products.filter(
    (product) => product.status === "out-of-stock",
  );
  const stockValue = products.reduce(
    (sum, product) => sum + product.cost * product.stock,
    0,
  );

  const filtered = products.filter(
    (product) =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.sku.toLowerCase().includes(query.toLowerCase()),
  );

  const reorder = products.filter((product) => product.status !== "in-stock");

  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: "Stock overview" },
    { id: "movements", label: "Stock movements" },
    { id: "reorder", label: "Reorder suggestions" },
  ];

  return (
    <PageContainer>
      <PageHeader
        title="Inventory"
        description="Track every unit, catch shortages early and keep shelves stocked."
        breadcrumb="Catalog / Inventory"
        actions={<Badge variant="secondary">{products.length} SKUs</Badge>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total products"
          value={String(products.length)}
          hint="tracked SKUs"
          icon={Boxes}
          tone="brand"
        />
        <StatCard
          title="Low stock"
          value={String(lowStock.length)}
          hint="need attention"
          icon={AlertTriangle}
          tone="orange"
        />
        <StatCard
          title="Out of stock"
          value={String(outOfStock.length)}
          hint="unavailable"
          icon={PackageX}
          tone="danger"
        />
        <StatCard
          title="Stock value"
          value={formatCurrency(stockValue)}
          hint="at cost price"
          icon={IndianRupee}
          tone="teal"
        />
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1.5 overflow-x-auto">
          {tabs.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-2 text-[12px] font-semibold transition-colors",
                tab === item.id
                  ? "border-brand bg-brand-light text-[#8a6d00]"
                  : "border-line bg-surface text-ink-soft hover:border-brand/50",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        {tab === "overview" ? (
          <SearchInput
            placeholder="Search stock..."
            value={query}
            onChange={setQuery}
            className="sm:max-w-xs"
          />
        ) : null}
      </div>

      <div className="mt-3">
        {tab === "overview" ? (
          <DataTable
            columns={columns}
            data={filtered}
            getRowKey={(row) => row.id}
          />
        ) : null}

        {tab === "movements" ? (
          <DataTable
            columns={movementColumns}
            data={stockMovements}
            getRowKey={(row) => row.id}
          />
        ) : null}

        {tab === "reorder" ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {reorder.map((product) => (
              <div
                key={product.id}
                className="rounded-md border border-line bg-surface p-4 shadow-card"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-sm text-xl"
                    style={{ backgroundColor: product.tint }}
                  >
                    {product.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-ink">
                      {product.name}
                    </p>
                    <p className="text-[11px] text-ink-soft">
                      {product.stock} {product.unit} left
                    </p>
                  </div>
                  <Badge variant={statusVariant(product.status)}>
                    {product.status === "out-of-stock" ? "Out" : "Low"}
                  </Badge>
                </div>
                <div className="mt-3 flex items-center justify-between rounded-sm bg-canvas p-2.5">
                  <span className="text-[11px] text-ink-soft">
                    Suggested reorder
                  </span>
                  <span className="text-[13px] font-bold text-ink">
                    {Math.max(24, 40 - product.stock)} units
                  </span>
                </div>
                <Button size="sm" className="mt-3 w-full">
                  <ShoppingCart className="h-3.5 w-3.5" /> Create purchase
                </Button>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-md border border-line bg-surface p-3 text-[12px] text-ink-soft">
        <RefreshCw className="h-4 w-4" />
        Stock levels are mock data for the frontend preview.
      </div>
    </PageContainer>
  );
}
