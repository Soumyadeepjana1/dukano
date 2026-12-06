import type { Metadata } from "next";

import { AiChat } from "@/components/modules/ai-chat";

export const metadata: Metadata = { title: "DUKANO AI" };

export default function AiPage() {
  return <AiChat />;
}
