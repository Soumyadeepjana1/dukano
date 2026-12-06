"use client";

import * as React from "react";
import {
  Building2,
  Check,
  IndianRupee,
  Package,
  Plus,
  ShieldCheck,
  Users,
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
import { workspaces as seedWorkspaces, type Workspace } from "@/lib/advanced-data";
import { cn, formatCurrency } from "@/lib/utils";

const tints = ["#FFF4B8", "#E8F4FF", "#E5F7F0", "#FFE8D6", "#F0EAFF"];

export function WorkspacesView() {
  const [items, setItems] = React.useState<Workspace[]>(seedWorkspaces);
  const [open, setOpen] = React.useState(false);
  const [form, setForm] = React.useState({
    name: "",
    type: "General Retail",
    branch: "",
  });

  function switchTo(id: string) {
    setItems((current) =>
      current.map((workspace) => ({
        ...workspace,
        active: workspace.id === id,
      })),
    );
  }

  function createWorkspace(event: React.FormEvent) {
    event.preventDefault();
    const newWorkspace: Workspace = {
      id: `w-${Date.now()}`,
      name: form.name,
      type: form.type,
      branch: form.branch || "New branch",
      products: 0,
      customers: 0,
      revenue: 0,
      tint: tints[items.length % tints.length],
      active: false,
    };
    setItems((current) => [...current, newWorkspace]);
    setForm({ name: "", type: "General Retail", branch: "" });
    setOpen(false);
  }

  return (
    <PageContainer>
      <PageHeader
        title="Workspaces"
        description="Run multiple businesses from one owner account — fully isolated."
        breadcrumb="Commerce / Workspaces"
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus /> New business
          </Button>
        }
      />

      <div className="mb-4 flex items-start gap-3 rounded-md border border-teal/30 bg-teal/5 p-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-teal/10 text-teal">
          <ShieldCheck className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[13px] font-bold text-ink">
            Each business is fully isolated
          </p>
          <p className="text-[12px] text-ink-soft">
            Inventory, customers, suppliers, sales, expenses and staff
            permissions never mix between workspaces.
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((workspace) => (
          <div
            key={workspace.id}
            className={cn(
              "rounded-md border bg-surface p-4 shadow-card transition-all",
              workspace.active
                ? "border-brand ring-1 ring-brand"
                : "border-line hover:-translate-y-0.5",
            )}
          >
            <div className="flex items-start gap-3">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm text-xl"
                style={{ backgroundColor: workspace.tint }}
              >
                <Building2 className="h-5 w-5 text-[#202124]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-bold text-ink">
                  {workspace.name}
                </p>
                <p className="truncate text-[11px] text-ink-soft">
                  {workspace.type}
                </p>
                <p className="truncate text-[10px] text-ink-soft">
                  {workspace.branch}
                </p>
              </div>
              {workspace.active ? (
                <Badge variant="success">
                  <Check className="h-3 w-3" /> Active
                </Badge>
              ) : null}
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="rounded-sm bg-canvas p-2 text-center">
                <Package className="mx-auto h-3.5 w-3.5 text-ink-soft" />
                <p className="mt-1 text-[13px] font-extrabold text-ink">
                  {workspace.products}
                </p>
                <p className="text-[9px] uppercase text-ink-soft">Products</p>
              </div>
              <div className="rounded-sm bg-canvas p-2 text-center">
                <Users className="mx-auto h-3.5 w-3.5 text-ink-soft" />
                <p className="mt-1 text-[13px] font-extrabold text-ink">
                  {workspace.customers}
                </p>
                <p className="text-[9px] uppercase text-ink-soft">Customers</p>
              </div>
              <div className="rounded-sm bg-canvas p-2 text-center">
                <IndianRupee className="mx-auto h-3.5 w-3.5 text-ink-soft" />
                <p className="mt-1 text-[12px] font-extrabold text-ink">
                  {formatCurrency(workspace.revenue)}
                </p>
                <p className="text-[9px] uppercase text-ink-soft">Revenue</p>
              </div>
            </div>

            <Button
              size="sm"
              variant={workspace.active ? "outline" : "default"}
              className="mt-3 w-full"
              disabled={workspace.active}
              onClick={() => switchTo(workspace.id)}
            >
              {workspace.active ? "Current workspace" : "Switch to workspace"}
            </Button>
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create business workspace</DialogTitle>
            <DialogDescription>
              Add a new business. Its records will be completely separate.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={createWorkspace} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="ws-name">Business name</Label>
              <Input
                id="ws-name"
                required
                placeholder="e.g. Sharma Electronics"
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ws-type">Business type</Label>
              <select
                id="ws-type"
                value={form.type}
                onChange={(event) =>
                  setForm({ ...form, type: event.target.value })
                }
                className="h-11 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70"
              >
                <option>General Retail</option>
                <option>Kirana / Grocery</option>
                <option>Hardware & Electrical</option>
                <option>Mobile Repair</option>
                <option>Wholesale</option>
                <option>Clothing & Fashion</option>
                <option>Restaurant & Cafe</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ws-branch">Branch / location</Label>
              <Input
                id="ws-branch"
                placeholder="e.g. Salt Lake — Kolkata"
                value={form.branch}
                onChange={(event) =>
                  setForm({ ...form, branch: event.target.value })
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
              <Button type="submit">Create workspace</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </PageContainer>
  );
}
