import type { Metadata } from "next";
import { Settings } from "lucide-react";

import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <ModulePlaceholder
      title="Settings"
      description="Configure your business profile, taxes, language and preferences."
      icon={Settings}
      features={[
        "Business profile",
        "Tax configuration",
        "Language and region",
        "Account security",
        "Notification preferences",
        "Subscription management",
      ]}
    />
  );
}
