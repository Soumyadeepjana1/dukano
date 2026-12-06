import type { Metadata } from "next";
import { Sparkles } from "lucide-react";

import { PlaceholderPage } from "@/components/shared/placeholder-page";

export const metadata: Metadata = {
  title: "DUKANO AI",
};

export default function AiPage() {
  return (
    <PlaceholderPage
      title="DUKANO AI"
      description="AI-powered business insights and recommendations."
      icon={Sparkles}
    />
  );
}
