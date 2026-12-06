import type { Metadata } from "next";

import { WorkspacesView } from "@/components/modules/workspaces-view";

export const metadata: Metadata = { title: "Workspaces" };

export default function WorkspacesPage() {
  return <WorkspacesView />;
}
