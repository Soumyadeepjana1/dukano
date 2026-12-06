import type { Metadata } from "next";

import { PosTerminal } from "@/components/modules/pos-terminal";

export const metadata: Metadata = { title: "Sales & POS" };

export default function SalesPage() {
  return <PosTerminal />;
}
