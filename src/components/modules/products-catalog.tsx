"use client";

import * as React from "react";
import {
  LayoutGrid,
  List,
  MoreVertical,
  Package,
  PackagePlus,
  Pencil,
  Plus,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";

import { Badge, statusVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SearchInput } from "@/components/shared/search-input";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { categories, products as seedProducts, type Product } from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";

const categoryEmoji: Record<string, string> = {
  Grocery: "🛒",
  Beverages: "🥤",
  Snacks: "🍪",
  Dairy: "🧀",
  "Personal Care": "🧴",
  Household: "🧹",
  Stationery: "✏️",
  Electronics: "🔌",
};

const categoryTint: Record<string, string> = {
  Grocery: "#FFF4B8",
  Beverages: "#FFE1E1",
  Snacks: "#FFE8D6",
  Dairy: "#E8F4FF",
  "Personal Care": "#E5F7F0",
  Household: "#E5F7F0",
  Stationery: "#E8F4FF",
  Electronics: "#F0EAFF",
};

const emptyForm = { name: "", category: "Grocery", price: "", stock: "" };

function statusFromStock(stock: number): Product["status"] {
  if (stock <= 0) return "out-of-stock";
  if (stock < 10) return "low-stock";
  return "in-stock";
}

export function ProductsCatalog() {
  const [items, setItems] = React.useState<Product[]>(seedProducts);
  const [query, setQuery] = React.useState("");
  const [activeCategory, setActiveCategory] = React.useState("All");
  const [view, setView] = React.useState<"grid" | "list">("grid");
  const [open, setOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [form, setForm] = React.useState(emptyForm);

  const filtered = items.filter((product) => {
    const matchesQuery =
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.sku.toLowerCase().includes(query.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;
    return matchesQuery && matchesCategory;
  });

  function openAdd() {
    setEditingId(null);
    setForm(emptyForm);
    setOpen(true);
  }

  function openEdit(product: Product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
    });
    setOpen(true);
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const price = Number(form.price) || 0;
    const stock = Number(form.stock) || 0;

    if (editingId) {
      setItems((current) =>
        current.map((product) =>
          product.id === editingId
            ? {
                ...product,
                name: form.name,
                category: form.category,
                price,
                stock,
                status: statusFromStock(stock),
                emoji: categoryEmoji[form.category] ?? product.emoji,
                tint: categoryTint[form.category] ?? product.tint,
              }
            : product,
        ),
      );
    } else {
      const newProduct: Product = {
        id: `p-${Date.now()}`,
        name: form.name,
        category: form.category,
        sku: `DUK-${form.category.slice(0, 3).toUpperCase()}-${Math.floor(
          1000 + Math.random() * 9000,
        )}`,
        price,
        cost: Math.round(price * 0.82),
        stock,
        unit: "1 pc",
        emoji: categoryEmoji[form.category] ?? "📦",
        tint: categoryTint[form.category] ?? "#FFF4B8",
        status: statusFromStock(stock),
      };
      setItems((current) => [newProduct, ...current]);
    }
    setOpen(false);
  }

  function handleDelete(id: string) {
    setItems((current) => current.filter((product) => product.id !== id));
  }

  return (
    <PageContainer>
      <PageHeader
        title="Products"
        description="Your complete catalogue — search, filter and manage every item in your shop."
        breadcrumb="Catalog / Products"
        actions={
          <>
            <Badge variant="secondary">{items.length} products</Badge>
            <Button onClick={openAdd}>
              <PackagePlus /> Add Product
            </Button>
          </>
        }
      />

      {/* Blinkit-style promo strip */}
      <div className="mb-4 flex flex-col gap-3 overflow-hidden rounded-lg bg-brand p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#8a6d00]">
            Fresh stock, faster billing
          </p>
          <h2 className="mt-0.5 text-lg font-extrabold text-[#202124]">
            Keep your shelves full and your customers happy
          </h2>
        </div>
        <Button
          variant="secondary"
          size="sm"
          className="w-fit bg-[#202124] text-white hover:bg-black"
          onClick={openAdd}
        >
          <Plus className="h-4 w-4" /> Quick add
        </Button>
      </div>

      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center">
        <SearchInput
          placeholder="Search products by name or SKU..."
          value={query}
          onChange={setQuery}
          className="flex-1"
        />
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" aria-label="Filters">
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
          <div className="flex rounded-md border border-line bg-surface p-0.5">
            <button
              onClick={() => setView("grid")}
              aria-label="Grid view"
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-sm transition-colors",
                view === "grid"
                  ? "bg-brand-light text-[#8a6d00]"
                  : "text-ink-soft hover:bg-black/5 dark:hover:bg-white/10",
              )}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setView("list")}
              aria-label="List view"
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-sm transition-colors",
                view === "list"
                  ? "bg-brand-light text-[#8a6d00]"
                  : "text-ink-soft hover:bg-black/5 dark:hover:bg-white/10",
              )}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto pb-1">
        {categories.map((category) => {
          const active = activeCategory === category.name;
          return (
            <button
              key={category.name}
              onClick={() => setActiveCategory(category.name)}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-[12px] font-semibold transition-colors",
                active
                  ? "border-brand bg-brand-light text-[#8a6d00]"
                  : "border-line bg-surface text-ink-soft hover:border-brand/50",
              )}
            >
              <span>{category.emoji}</span>
              {category.name}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-line bg-surface py-16 text-center">
          <Package className="mb-3 h-8 w-8 text-ink-soft" />
          <p className="font-bold text-ink">No products found</p>
          <p className="mt-1 text-[13px] text-ink-soft">
            Try a different search or category.
          </p>
        </div>
      ) : view === "grid" ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-md border border-line bg-surface p-3 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand"
            >
              <div className="mb-2 flex items-start justify-between">
                <Badge variant={statusVariant(product.status)}>
                  {product.status === "in-stock"
                    ? "In stock"
                    : product.status === "low-stock"
                      ? "Low stock"
                      : "Out of stock"}
                </Badge>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      aria-label="Product actions"
                      className="rounded-sm p-1 text-ink-soft hover:bg-black/5 dark:hover:bg-white/10"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => openEdit(product)}>
                      <Pencil /> Edit product
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      className="text-danger focus:bg-danger/10 [&_svg]:text-danger"
                      onClick={() => handleDelete(product.id)}
                    >
                      <Trash2 /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div
                className="flex h-24 items-center justify-center rounded-sm text-4xl"
                style={{ backgroundColor: product.tint }}
              >
                {product.emoji}
              </div>

              <div className="mt-2.5 flex-1">
                <p className="line-clamp-2 min-h-[34px] text-[13px] font-semibold leading-tight text-ink">
                  {product.name}
                </p>
                <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-ink-soft">
                  {product.unit} · {product.sku}
                </p>
              </div>

              <div className="mt-2 flex items-end justify-between">
                <div>
                  <p className="text-[15px] font-extrabold text-ink">
                    {formatCurrency(product.price)}
                  </p>
                  <p className="text-[10px] text-ink-soft">
                    {product.stock} in stock
                  </p>
                </div>
                <Button
                  size="sm"
                  className="h-8 rounded-sm px-3 text-[12px]"
                  onClick={() => openEdit(product)}
                >
                  Edit
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-md border border-line bg-surface">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-3 border-b border-line p-3 last:border-0 hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
            >
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm text-2xl"
                style={{ backgroundColor: product.tint }}
              >
                {product.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-ink">
                  {product.name}
                </p>
                <p className="text-[11px] text-ink-soft">
                  {product.category} · {product.sku} · {product.stock} in stock
                </p>
              </div>
              <p className="text-[14px] font-extrabold text-ink">
                {formatCurrency(product.price)}
              </p>
              <Badge variant={statusVariant(product.status)}>
                {product.status === "in-stock"
                  ? "In stock"
                  : product.status === "low-stock"
                    ? "Low"
                    : "Out"}
              </Badge>
              <Button variant="outline" size="sm" onClick={() => openEdit(product)}>
                <Pencil className="h-3.5 w-3.5" /> Edit
              </Button>
            </div>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingId ? "Edit product" : "Add product"}</DialogTitle>
            <DialogDescription>
              {editingId
                ? "Update the product details below."
                : "Add a new product to your catalogue."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="product-name">Product name</Label>
              <Input
                id="product-name"
                required
                placeholder="e.g. Amul Butter 500g"
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="product-category">Category</Label>
                <select
                  id="product-category"
                  value={form.category}
                  onChange={(event) =>
                    setForm({ ...form, category: event.target.value })
                  }
                  className="h-11 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70"
                >
                  {categories
                    .filter((category) => category.name !== "All")
                    .map((category) => (
                      <option key={category.name} value={category.name}>
                        {category.name}
                      </option>
                    ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="product-stock">Stock quantity</Label>
                <Input
                  id="product-stock"
                  type="number"
                  min="0"
                  required
                  placeholder="0"
                  value={form.stock}
                  onChange={(event) =>
                    setForm({ ...form, stock: event.target.value })
                  }
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="product-price">Selling price (₹)</Label>
              <Input
                id="product-price"
                type="number"
                min="0"
                required
                placeholder="0"
                value={form.price}
                onChange={(event) =>
                  setForm({ ...form, price: event.target.value })
                }
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">
                {editingId ? "Save changes" : "Add product"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </PageContainer>
  );
}
