"use client";

import * as React from "react";
import { Gift, Phone, UserPlus, Users, Wallet } from "lucide-react";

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
import { StatCard } from "@/components/shared/stat-card";
import { customers as seedCustomers, type Customer } from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";

type Filter = "all" | "dues" | "clear";

const emptyForm = { name: "", phone: "", outstanding: "" };

export function CustomersView() {
  const [items, setItems] = React.useState<Customer[]>(seedCustomers);
  const [query, setQuery] = React.useState("");
  const [filter, setFilter] = React.useState<Filter>("all");
  const [open, setOpen] = React.useState(false);
  const [form, setForm] = React.useState(emptyForm);

  const filtered = items.filter((customer) => {
    const matchesQuery =
      customer.name.toLowerCase().includes(query.toLowerCase()) ||
      customer.phone.includes(query);
    const matchesFilter =
      filter === "all"
        ? true
        : filter === "dues"
          ? customer.outstanding > 0
          : customer.outstanding === 0;
    return matchesQuery && matchesFilter;
  });

  const totalDues = items.reduce((sum, customer) => sum + customer.outstanding, 0);
  const totalLoyalty = items.reduce((sum, customer) => sum + customer.loyalty, 0);

  function addCustomer(event: React.FormEvent) {
    event.preventDefault();
    const initials = form.name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    const newCustomer: Customer = {
      id: `c-${Date.now()}`,
      name: form.name,
      phone: form.phone,
      outstanding: Number(form.outstanding) || 0,
      totalPurchases: 0,
      lastTransaction: "Just now",
      loyalty: 0,
      initials: initials || "NC",
      tint: "#FFF4B8",
    };
    setItems((current) => [newCustomer, ...current]);
    setForm(emptyForm);
    setOpen(false);
  }

  function collect(customerId: string) {
    setItems((current) =>
      current.map((customer) =>
        customer.id === customerId ? { ...customer, outstanding: 0 } : customer,
      ),
    );
  }

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All customers" },
    { id: "dues", label: "With dues" },
    { id: "clear", label: "Fully paid" },
  ];

  return (
    <PageContainer>
      <PageHeader
        title="Customers"
        description="Know your customers, track dues and reward loyalty."
        breadcrumb="Sales / Customers"
        actions={
          <Button onClick={() => setOpen(true)}>
            <UserPlus /> Add customer
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Total customers"
          value={String(items.length)}
          hint="active this month"
          icon={Users}
          tone="brand"
        />
        <StatCard
          title="Outstanding dues"
          value={formatCurrency(totalDues)}
          hint="across customers"
          icon={Wallet}
          tone="orange"
        />
        <StatCard
          title="Loyalty points"
          value={totalLoyalty.toLocaleString("en-IN")}
          hint="issued to date"
          icon={Gift}
          tone="teal"
        />
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <SearchInput
          placeholder="Search customers by name or phone..."
          value={query}
          onChange={setQuery}
          className="flex-1"
        />
        <div className="flex gap-1.5">
          {filters.map((option) => (
            <button
              key={option.id}
              onClick={() => setFilter(option.id)}
              className={cn(
                "rounded-full border px-3 py-2 text-[12px] font-semibold transition-colors",
                filter === option.id
                  ? "border-brand bg-brand-light text-[#8a6d00]"
                  : "border-line bg-surface text-ink-soft hover:border-brand/50",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((customer) => (
          <div
            key={customer.id}
            className="rounded-md border border-line bg-surface p-4 shadow-card"
          >
            <div className="flex items-start gap-3">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-[#202124]"
                style={{ backgroundColor: customer.tint }}
              >
                {customer.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-bold text-ink">
                  {customer.name}
                </p>
                <p className="flex items-center gap-1 text-[11px] text-ink-soft">
                  <Phone className="h-3 w-3" /> {customer.phone}
                </p>
              </div>
              <Badge
                variant={customer.outstanding > 0 ? "warning" : "success"}
              >
                {customer.outstanding > 0 ? "Pending" : "Paid"}
              </Badge>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-sm bg-canvas p-2.5">
                <p className="text-[10px] uppercase tracking-wide text-ink-soft">
                  Outstanding
                </p>
                <p
                  className={cn(
                    "text-[14px] font-extrabold",
                    customer.outstanding > 0 ? "text-danger" : "text-success",
                  )}
                >
                  {formatCurrency(customer.outstanding)}
                </p>
              </div>
              <div className="rounded-sm bg-canvas p-2.5">
                <p className="text-[10px] uppercase tracking-wide text-ink-soft">
                  Total purchases
                </p>
                <p className="text-[14px] font-extrabold text-ink">
                  {formatCurrency(customer.totalPurchases)}
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-ink-soft">
              <span>Last: {customer.lastTransaction}</span>
              <span className="flex items-center gap-1 font-semibold text-teal">
                <Gift className="h-3 w-3" /> {customer.loyalty} pts
              </span>
            </div>

            {customer.outstanding > 0 ? (
              <Button
                size="sm"
                variant="outline"
                className="mt-3 w-full"
                onClick={() => collect(customer.id)}
              >
                Collect payment
              </Button>
            ) : null}
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add customer</DialogTitle>
            <DialogDescription>
              Create a customer profile to track purchases and dues.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={addCustomer} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="customer-name">Full name</Label>
              <Input
                id="customer-name"
                required
                placeholder="e.g. Rahul Sharma"
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="customer-phone">Phone number</Label>
              <Input
                id="customer-phone"
                required
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={(event) =>
                  setForm({ ...form, phone: event.target.value })
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="customer-due">Opening outstanding (₹)</Label>
              <Input
                id="customer-due"
                type="number"
                min="0"
                placeholder="0"
                value={form.outstanding}
                onChange={(event) =>
                  setForm({ ...form, outstanding: event.target.value })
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
              <Button type="submit">Add customer</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </PageContainer>
  );
}
