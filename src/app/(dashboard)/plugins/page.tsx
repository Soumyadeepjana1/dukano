import type { Metadata } from "next";

import { PluginsView } from "@/components/modules/plugins-view";

export const metadata: Metadata = { title: "Plugins" };

export default function PluginsPage() {
  return <PluginsView />;
}
