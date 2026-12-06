import type { Metadata } from "next";

import { PrivacyView } from "@/components/modules/privacy-view";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return <PrivacyView />;
}
