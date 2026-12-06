"use client";

import * as React from "react";
import {
  Banknote,
  CheckCircle2,
  CreditCard,
  Minus,
  Plus,
  ScanBarcode,
  ShoppingCart,
  Smartphone,
  Trash2,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { categories, products, type Product } from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";

type CartLine = { product: Product; qty: number };
type PaymentMethod = "Cash" | "UPI" | "Card";

const paymentMethods: { id: PaymentMethod; icon: typeof Banknote }[] = [
  { id: "Cash", icon: Banknote },
  { id: "UPI", icon: Smartphone },
  { id: "Card", icon: CreditCard },
];

export function PosTerminal() {
  const [cart, setCart] = React.useState<CartLine[]>([]);
  const [query, setQuery] = React.useState("");
  const [activeCategory, setActiveCategory] = React.useState("All");
  const [discount, setDiscount] = React.useState(0);
  const [method, setMethod] = React.useState<PaymentMethod>("UPI");
  const [receiptOpen, setReceiptOpen] = React.useState(false);
  const [lastTotal, setLastTotal] = React.useState(0);

  const filtered = products.filter((product) => {
    const matchesQuery =
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.sku.toLowerCase().includes(query.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;
    return matchesQuery && matchesCategory;
  });

  const subtotal = cart.reduce(
    (sum, line) => sum + line.product.price * line.qty,
    0,
  );
  const discountAmount = Math.round((subtotal * discount) / 100);
  const taxable = subtotal - discountAmount;
  const tax = Math.round(taxable * 0.05);
  const total = taxable + tax;
  const itemCount = cart.reduce((sum, line) => sum + line.qty, 0);

  function addToCart(product: Product) {
    setCart((current) => {
      const existing = current.find((line) => line.product.id === product.id);
      if (existing) {
        return current.map((line) =>
          line.product.id === product.id
            ? { ...line, qty: line.qty + 1 }
            : line,
        );
      }
      return [...current, { product, qty: 1 }];
    });
  }

  function changeQty(productId: string, delta: number) {
    setCart((current) =>
      current
        .map((line) =>
          line.product.id === productId
            ? { ...line, qty: line.qty + delta }
            : line,
        )
        .filter((line) => line.qty > 0),
    );
  }

  function removeLine(productId: string) {
    setCart((current) =>
      current.filter((line) => line.product.id !== productId),
    );
  }

  function checkout() {
    if (cart.length === 0) return;
    setLastTotal(total);
    setReceiptOpen(true);
    setCart([]);
    setDiscount(0);
  }

  const qtyFor = (productId: string) =>
    cart.find((line) => line.product.id === productId)?.qty ?? 0;

  return (
    <PageContainer>
      <PageHeader
        title="Sales & POS"
        description="Bill customers in seconds with a fast, touch-friendly checkout."
        breadcrumb="Sales / Point of Sale"
        actions={
          <>
            <Badge variant="success">
              <span className="h-1.5 w-1.5 rounded-full bg-success" /> Register
              open
            </Badge>
            <Button variant="outline" size="sm">
              <ScanBarcode className="h-4 w-4" /> Scan barcode
            </Button>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        {/* Product selection */}
        <div>
          <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center">
            <SearchInput
              placeholder="Search products or scan a barcode..."
              value={query}
              onChange={setQuery}
              className="flex-1"
            />
          </div>

          <div className="no-scrollbar mb-3 flex gap-2 overflow-x-auto pb-1">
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

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product) => {
              const qty = qtyFor(product.id);
              const outOfStock = product.stock === 0;
              return (
                <div
                  key={product.id}
                  className={cn(
                    "flex flex-col overflow-hidden rounded-md border bg-surface p-2.5 shadow-card transition-all",
                    qty > 0 ? "border-brand ring-1 ring-brand" : "border-line",
                    outOfStock && "opacity-60",
                  )}
                >
                  <div
                    className="flex h-20 items-center justify-center rounded-sm text-3xl"
                    style={{ backgroundColor: product.tint }}
                  >
                    {product.emoji}
                  </div>
                  <p className="mt-2 line-clamp-2 min-h-[32px] text-[12px] font-semibold leading-tight text-ink">
                    {product.name}
                  </p>
                  <p className="mt-0.5 text-[10px] text-ink-soft">
                    {product.stock} in stock
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[14px] font-extrabold text-ink">
                      {formatCurrency(product.price)}
                    </span>
                    {outOfStock ? (
                      <Badge variant="destructive">Out</Badge>
                    ) : qty === 0 ? (
                      <Button
                        size="sm"
                        className="h-8 rounded-sm px-3 text-[12px]"
                        onClick={() => addToCart(product)}
                      >
                        ADD
                      </Button>
                    ) : (
                      <div className="flex items-center gap-1 rounded-sm bg-brand px-1">
                        <button
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center rounded-sm text-[#202124] hover:bg-black/10"
                          onClick={() => changeQty(product.id, -1)}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-4 text-center text-[12px] font-bold text-[#202124]">
                          {qty}
                        </span>
                        <button
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center rounded-sm text-[#202124] hover:bg-black/10"
                          onClick={() => addToCart(product)}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cart */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <div className="overflow-hidden rounded-md border border-line bg-surface shadow-card">
            <div className="flex items-center justify-between border-b border-line bg-brand-light/60 px-4 py-3">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-4 w-4 text-[#8a6d00]" />
                <span className="text-[14px] font-bold text-ink">Cart</span>
              </div>
              <Badge variant="default">{itemCount} items</Badge>
            </div>

            <div className="max-h-[320px] overflow-y-auto p-3">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <ShoppingCart className="mb-2 h-7 w-7 text-ink-soft" />
                  <p className="text-[13px] font-semibold text-ink">
                    Cart is empty
                  </p>
                  <p className="text-[11px] text-ink-soft">
                    Tap ADD on a product to start billing.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {cart.map((line) => (
                    <div
                      key={line.product.id}
                      className="flex items-center gap-2 rounded-sm border border-line p-2"
                    >
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-lg"
                        style={{ backgroundColor: line.product.tint }}
                      >
                        {line.product.emoji}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[12px] font-semibold text-ink">
                          {line.product.name}
                        </p>
                        <p className="text-[11px] text-ink-soft">
                          {formatCurrency(line.product.price)} × {line.qty}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          aria-label="Decrease"
                          className="flex h-6 w-6 items-center justify-center rounded-sm border border-line hover:bg-black/5 dark:hover:bg-white/10"
                          onClick={() => changeQty(line.product.id, -1)}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-4 text-center text-[12px] font-bold">
                          {line.qty}
                        </span>
                        <button
                          aria-label="Increase"
                          className="flex h-6 w-6 items-center justify-center rounded-sm border border-line hover:bg-black/5 dark:hover:bg-white/10"
                          onClick={() => addToCart(line.product)}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          aria-label="Remove"
                          className="ml-1 text-ink-soft hover:text-danger"
                          onClick={() => removeLine(line.product.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2 border-t border-line p-4">
              <div className="flex items-center justify-between text-[12px] text-ink-soft">
                <span>Subtotal</span>
                <span className="font-semibold text-ink">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[12px]">
                <span className="text-ink-soft">Discount (%)</span>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  value={discount}
                  onChange={(event) =>
                    setDiscount(
                      Math.min(100, Math.max(0, Number(event.target.value) || 0)),
                    )
                  }
                  className="h-8 w-20 text-right text-[12px]"
                />
              </div>
              <div className="flex items-center justify-between text-[12px] text-ink-soft">
                <span>Tax (5%)</span>
                <span className="font-semibold text-ink">
                  {formatCurrency(tax)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-dashed border-line pt-2">
                <span className="text-[13px] font-bold text-ink">Total</span>
                <span className="text-lg font-extrabold text-ink">
                  {formatCurrency(total)}
                </span>
              </div>

              <div>
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
                  Payment method
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {paymentMethods.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setMethod(option.id)}
                      className={cn(
                        "flex flex-col items-center gap-1 rounded-sm border py-2 text-[11px] font-semibold transition-colors",
                        method === option.id
                          ? "border-brand bg-brand-light text-[#8a6d00]"
                          : "border-line text-ink-soft hover:border-brand/50",
                      )}
                    >
                      <option.icon className="h-4 w-4" />
                      {option.id}
                    </button>
                  ))}
                </div>
              </div>

              <Button
                className="mt-1 w-full"
                size="lg"
                disabled={cart.length === 0}
                onClick={checkout}
              >
                Checkout · {formatCurrency(total)}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={receiptOpen} onOpenChange={setReceiptOpen}>
        <DialogContent className="max-w-sm">
          <div className="flex flex-col items-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-success/10 text-success">
              <CheckCircle2 className="h-7 w-7" />
            </span>
            <DialogHeader className="mt-3 items-center text-center">
              <DialogTitle>Payment successful</DialogTitle>
              <DialogDescription>
                Collected {formatCurrency(lastTotal)} via {method}.
              </DialogDescription>
            </DialogHeader>
          </div>
          <DialogFooter className="sm:justify-center">
            <Button onClick={() => setReceiptOpen(false)}>
              Start new sale
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageContainer>
  );
}
