import type { Metadata } from "next";
import { Users } from "lucide-react";

import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = {
  title: "Customers",
};

export default function CustomersPage() {
  return (
    <PlaceholderPage
      title="Customers"
      description="Customer profiles, purchase history, outstanding dues and loyalty points."
      icon={Users}
    />
  );
}
