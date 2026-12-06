import type { LucideIcon } from "lucide-react";
import { Construction } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon?: LucideIcon;
}

/**
 * Standard "module coming soon" page. Every planned module renders this
 * until Developer 2 builds the real screen; swap the page body per route.
 */
export function PlaceholderPage({
  title,
  description,
  icon = Construction,
}: PlaceholderPageProps) {
  return (
    <PageContainer>
      <PageHeader title={title} description={description} />
      <EmptyState
        icon={icon}
        title="Coming soon"
        description={`The ${title} module is planned. The frontend foundation for this page is ready for Developer 2 to build on.`}
      />
    </PageContainer>
  );
}