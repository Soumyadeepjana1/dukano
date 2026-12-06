import type { Metadata } from "next";

import { CommerceView } from "@/components/modules/commerce-view";

export const metadata: Metadata = { title: "Omnichannel" };

export default function CommercePage() {
  return <CommerceView />;
}
