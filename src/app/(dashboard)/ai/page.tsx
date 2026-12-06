import type { Metadata } from "next";
import { Sparkles } from "lucide-react";

import { ModulePlaceholder } from "@/components/shared/module-placeholder";

export const metadata: Metadata = { title: "DUKANO AI" };

export default function AiPage() {
  return (
    <ModulePlaceholder
      title="DUKANO AI"
      description="Ask DUKANO AI questions about your business in natural language."
      icon={Sparkles}
      features={[
        "Natural-language business queries",
        "Business performance insights",
        "Reorder recommendations",
        "Sales trend analysis",
        "Suggested business actions",
        "Clear distinction of actual records vs AI estimates",
      ]}
    />
  );
}
