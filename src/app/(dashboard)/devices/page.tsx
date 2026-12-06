import type { Metadata } from "next";
import {
  CheckCircle2,
  Cpu,
  CreditCard,
  FileText,
  Plus,
  Printer,
  QrCode,
  Scale,
  ScanBarcode,
  XCircle,
} from "lucide-react";

import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { devices, type Device } from "@/lib/advanced-data";

export const metadata: Metadata = { title: "Devices" };

const deviceIcons: Record<string, typeof Cpu> = {
  Printer: Printer,
  Scanner: ScanBarcode,
  "QR Code Scanner": QrCode,
  "Cash Drawer": CreditCard,
  "Weighing Scale": Scale,
  "PDF Invoice Export": FileText,
};

function statusVariant(status: Device["status"]) {
  switch (status) {
    case "Connected":
      return "success" as const;
    case "Available":
      return "warning" as const;
    default:
      return "destructive" as const;
  }
}

export default function DevicesPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Smart Devices"
        description="Connect printers, scanners and peripherals to your shop."
        breadcrumb="Platform / Devices"
        actions={
          <Button>
            <Plus /> Scan for devices
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Connected"
          value={String(devices.filter((d) => d.status === "Connected").length)}
          hint="ready to use"
          icon={CheckCircle2}
          tone="success"
        />
        <StatCard
          title="Available"
          value={String(devices.filter((d) => d.status === "Available").length)}
          hint="can be paired"
          icon={Cpu}
          tone="brand"
        />
        <StatCard
          title="Not supported"
          value={String(
            devices.filter((d) => d.status === "Not supported").length,
          )}
          hint="compatibility pending"
          icon={XCircle}
          tone="danger"
        />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {devices.map((device) => {
          const Icon = deviceIcons[device.name] ?? Cpu;
          return (
            <Card key={device.id} className="p-4">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-brand-light text-[#8a6d00]">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-bold text-ink">
                    {device.name}
                  </p>
                  <p className="text-[11px] text-ink-soft">{device.category}</p>
                </div>
                <Badge variant={statusVariant(device.status)}>
                  {device.status}
                </Badge>
              </div>
              <p className="mt-3 text-[11px] text-ink-soft">{device.note}</p>
              <Button
                size="sm"
                variant={device.status === "Connected" ? "outline" : "default"}
                className="mt-3 w-full"
                disabled={device.status === "Not supported"}
              >
                {device.status === "Connected"
                  ? "Manage device"
                  : device.status === "Available"
                    ? "Connect device"
                    : "Compatibility pending"}
              </Button>
            </Card>
          );
        })}
      </div>

      <Card className="mt-4">
        <CardContent className="p-4 text-[12px] text-ink-soft">
          Hardware support is shown only after a compatibility check. Devices
          marked “Not supported” are not yet validated for DUKANO.
        </CardContent>
      </Card>
    </PageContainer>
  );
}
