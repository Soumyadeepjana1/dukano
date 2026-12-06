import type { Metadata } from "next";
import { UserCog } from "lucide-react";

import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = {
  title: "Staff",
};

export default function StaffPage() {
  return (
    <PlaceholderPage
      title="Staff"
      description="Employee accounts, roles and permissions."
      icon={UserCog}
    />
  );
}
