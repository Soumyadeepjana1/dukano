import type { Metadata } from "next";
import { UserCog } from "lucide-react";

import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Staff Management" };

export default function StaffPage() {
  return (
    <ModulePlaceholder
      title="Staff Management"
      description="Manage staff accounts, roles, permissions and branch assignments."
      icon={UserCog}
      features={[
        "Staff accounts and invitations",
        "Role assignment",
        "Permission control",
        "Activity tracking",
        "Branch assignment",
        "Access restrictions",
      ]}
    />
  );
}
