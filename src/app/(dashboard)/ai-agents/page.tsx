import type { Metadata } from "next";

import { AiAgentsView } from "@/components/modules/ai-agents-view";

export const metadata: Metadata = { title: "AI Agents" };

export default function AiAgentsPage() {
  return <AiAgentsView />;
}
