import type { Metadata } from "next";
import { Clock, Phone, ShieldCheck, UserCog, UserPlus } from "lucide-react";

import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Badge, statusVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { staff } from "@/lib/data";

export const metadata: Metadata = { title: "Staff Management" };

const roles = [
  { role: "Owner", access: "Full access to all modules and settings" },
  { role: "Manager", access: "Sales, products, inventory and reports" },
  { role: "Cashier", access: "Sales & POS and customer collection" },
  { role: "Stock Keeper", access: "Inventory and purchase records" },
];

export default function StaffPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Staff Management"
        description="Manage your team, assign roles and control access."
        breadcrumb="Manage / Staff"
        actions={
          <Button>
            <UserPlus /> Invite staff
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Team members"
          value={String(staff.length)}
          hint="across this branch"
          icon={UserCog}
          tone="brand"
        />
        <StatCard
          title="Active"
          value={String(staff.filter((member) => member.status === "Active").length)}
          hint="currently working"
          icon={ShieldCheck}
          tone="success"
        />
        <StatCard
          title="Invited"
          value={String(staff.filter((member) => member.status === "Invited").length)}
          hint="pending acceptance"
          icon={Clock}
          tone="orange"
        />
        <StatCard
          title="Roles"
          value={String(roles.length)}
          hint="permission levels"
          icon={ShieldCheck}
          tone="teal"
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-2">
          {staff.map((member) => (
            <div
              key={member.id}
              className="rounded-md border border-line bg-surface p-4 shadow-card"
            >
              <div className="flex items-start gap-3">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-[#202124]"
                  style={{ backgroundColor: member.tint }}
                >
                  {member.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-bold text-ink">
                    {member.name}
                  </p>
                  <p className="text-[11px] text-ink-soft">{member.role}</p>
                </div>
                <Badge variant={statusVariant(member.status)}>
                  {member.status}
                </Badge>
              </div>
              <p className="mt-3 flex items-center gap-1 text-[11px] text-ink-soft">
                <Phone className="h-3 w-3" /> {member.phone}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm">
                  Edit role
                </Button>
                <Button variant="outline" size="sm" disabled={member.status === "Suspended"}>
                  Manage access
                </Button>
              </div>
            </div>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Roles & permissions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {roles.map((role) => (
              <div
                key={role.role}
                className="rounded-sm border border-line bg-canvas p-3"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#8a6d00]" />
                  <span className="text-[12px] font-bold text-ink">
                    {role.role}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-ink-soft">{role.access}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
