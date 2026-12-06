"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Command,
  FileText,
  Package,
  Search,
  Truck,
  User,
  Users,
  Wallet,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { allNavItems } from "@/config/navigation";
import {
  customers,
  expenses,
  invoices,
  products,
  suppliers,
} from "@/lib/data";
import { cn } from "@/lib/utils";

type Result = {
  id: string;
  label: string;
  sub: string;
  href: string;
  type: string;
  icon: typeof Package;
};

function buildResults(query: string): Result[] {
  const q = query.trim().toLowerCase();
  const pool: Result[] = [
    ...products.map((product) => ({
      id: `p-${product.id}`,
      label: product.name,
      sub: `${product.category} · ${product.sku}`,
      href: "/products",
      type: "Product",
      icon: Package,
    })),
    ...customers.map((customer) => ({
      id: `c-${customer.id}`,
      label: customer.name,
      sub: customer.phone,
      href: "/customers",
      type: "Customer",
      icon: User,
    })),
    ...suppliers.map((supplier) => ({
      id: `s-${supplier.id}`,
      label: supplier.name,
      sub: supplier.contact,
      href: "/suppliers",
      type: "Supplier",
      icon: Truck,
    })),
    ...invoices.map((invoice) => ({
      id: `i-${invoice.id}`,
      label: invoice.number,
      sub: `${invoice.customer} · ${invoice.status}`,
      href: "/invoices",
      type: "Invoice",
      icon: FileText,
    })),
    ...expenses.map((expense) => ({
      id: `e-${expense.id}`,
      label: expense.title,
      sub: `${expense.category} · ${expense.date}`,
      href: "/expenses",
      type: "Expense",
      icon: Wallet,
    })),
    ...allNavItems.map((item) => ({
      id: `n-${item.href}`,
      label: item.title,
      sub: item.description,
      href: item.href,
      type: "Page",
      icon: item.icon,
    })),
  ];

  if (!q) {
    return allNavItems.slice(0, 6).map((item) => ({
      id: `n-${item.href}`,
      label: item.title,
      sub: item.description,
      href: item.href,
      type: "Page",
      icon: item.icon,
    }));
  }

  return pool
    .filter(
      (result) =>
        result.label.toLowerCase().includes(q) ||
        result.sub.toLowerCase().includes(q) ||
        result.type.toLowerCase().includes(q),
    )
    .slice(0, 12);
}

export function CommandBar() {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const results = buildResults(query);

  function select(result: Result) {
    setOpen(false);
    setQuery("");
    router.push(result.href);
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex h-10 w-full items-center gap-2 rounded-md border border-line bg-canvas px-3 text-left text-[13px] text-ink-soft transition-colors hover:border-brand/60"
        aria-label="Open global search"
      >
        <Search className="h-4 w-4" />
        <span className="flex-1 truncate">Search everything...</span>
        <kbd className="hidden items-center gap-0.5 rounded border border-line bg-surface px-1.5 py-0.5 text-[10px] font-semibold text-ink-soft sm:flex">
          <Command className="h-3 w-3" />K
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="top-[20%] max-w-xl translate-y-0 gap-0 p-0">
          <DialogTitle className="sr-only">Global search</DialogTitle>
          <div className="flex items-center gap-2 border-b border-line px-4">
            <Search className="h-4 w-4 shrink-0 text-ink-soft" />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products, customers, invoices, pages..."
              className="h-12 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-soft/70 focus:outline-none"
            />
          </div>
          <div className="max-h-[360px] overflow-y-auto p-2">
            {results.length === 0 ? (
              <p className="px-3 py-8 text-center text-[13px] text-ink-soft">
                No results for “{query}”.
              </p>
            ) : (
              results.map((result) => (
                <button
                  key={result.id}
                  onClick={() => select(result)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-left transition-colors hover:bg-black/5 dark:hover:bg-white/10",
                  )}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-canvas text-ink-soft">
                    <result.icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-semibold text-ink">
                      {result.label}
                    </span>
                    <span className="block truncate text-[11px] text-ink-soft">
                      {result.sub}
                    </span>
                  </span>
                  <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wide text-ink-soft">
                    {result.type}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-soft" />
                </button>
              ))
            )}
          </div>
          <div className="flex items-center gap-3 border-t border-line px-4 py-2 text-[10px] text-ink-soft">
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" /> Products, customers, invoices, pages
            </span>
            <span className="ml-auto">Esc to close</span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
