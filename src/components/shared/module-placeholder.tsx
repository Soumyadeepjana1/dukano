import type { LucideIcon } from "lucide-react";
import { CheckCircle2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";

export type ModulePlaceholderProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
  status?: string;
};

export function ModulePlaceholder({
  title,
  description,
  icon,
  features,
  status = "In progress",
}: ModulePlaceholderProps) {
  return (
    <PageContainer>
      <PageHeader
        title={title}
        description={description}
        actions={<Badge variant="warning">{status}</Badge>}
      />
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="overflow-hidden p-0 lg:col-span-2">
          <EmptyState
            icon={icon}
            title={`${title} module is on the way`}
            description="The application shell and shared components are ready. This module will be built on top of the DUKANO foundation."
            className="rounded-none border-0 bg-transparent shadow-none"
          />
        </Card>
        <Card className="p-5">
          <h3 className="text-[15px] font-bold text-ink">Planned capabilities</h3>
          <p className="mt-1 text-[12px] text-ink-soft">
            Features scheduled for this module.
          </p>
          <ul className="mt-4 space-y-2.5">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-[13px] text-ink"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </PageContainer>
  );
}
