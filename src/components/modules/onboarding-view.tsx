"use client";

import * as React from "react";
import {
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  CloudUpload,
  Languages,
  MapPin,
  Package,
  PartyPopper,
  Receipt,
  Rocket,
  ShoppingCart,
  Sparkles,
  Store,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { onboardingSteps } from "@/lib/advanced-data";
import { cn, formatCurrency } from "@/lib/utils";

const languages = ["English", "हिन्दी", "বাংলা", "தமிழ்", "తెలుగు", "मराठी"];

const businessTypes = [
  { name: "Kirana", emoji: "🛒" },
  { name: "Hardware", emoji: "🔧" },
  { name: "Mobile Repair", emoji: "📱" },
  { name: "Wholesale", emoji: "📦" },
  { name: "Pharmacy", emoji: "💊" },
  { name: "Clothing", emoji: "👕" },
  { name: "Electronics", emoji: "🔌" },
  { name: "Restaurant", emoji: "🍽️" },
  { name: "Beauty", emoji: "💄" },
  { name: "General Retail", emoji: "🏪" },
];

const stepIcons = [
  Languages,
  Building2,
  Store,
  MapPin,
  Package,
  Receipt,
  Users,
  CloudUpload,
  ShoppingCart,
];

export function OnboardingView() {
  const [step, setStep] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const [language, setLanguage] = React.useState("English");
  const [businessType, setBusinessType] = React.useState("Kirana");
  const [autoBackup, setAutoBackup] = React.useState(true);
  const [taxEnabled, setTaxEnabled] = React.useState(true);

  const progress = Math.round(((step + 1) / onboardingSteps.length) * 100);
  const current = onboardingSteps[step];
  const Icon = stepIcons[step] ?? Rocket;

  function next() {
    if (step === onboardingSteps.length - 1) {
      setDone(true);
      return;
    }
    setStep((value) => Math.min(value + 1, onboardingSteps.length - 1));
  }

  function back() {
    setStep((value) => Math.max(value - 1, 0));
  }

  if (done) {
    return (
      <PageContainer>
        <Card className="mx-auto max-w-xl p-8 text-center">
          <div className="mx-auto flex h-16 w-16 animate-float items-center justify-center rounded-full bg-brand-light text-4xl">
            <PartyPopper className="h-8 w-8 text-[#8a6d00]" />
          </div>
          <h2 className="mt-4 text-[22px] font-extrabold text-ink">
            Your shop is ready!
          </h2>
          <p className="mx-auto mt-1 max-w-sm text-[13px] text-ink-soft">
            {language} · {businessType} · Setup complete. You can start billing,
            adding products and inviting staff right away.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Badge variant="success">
              <Check className="h-3 w-3" /> {onboardingSteps.length} steps done
            </Badge>
            <Badge variant="secondary">Demo data loaded</Badge>
          </div>
          <div className="mt-6 flex justify-center gap-2">
            <Button variant="outline" onClick={() => { setDone(false); setStep(0); }}>
              Restart setup
            </Button>
            <Button>
              <Rocket /> Go to dashboard
            </Button>
          </div>
        </Card>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeader
        title="Guided Setup"
        description="Get your business running in a few simple steps."
        breadcrumb="Platform / Onboarding"
        actions={<Badge variant="secondary">Step {step + 1} of {onboardingSteps.length}</Badge>}
      />

      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <Card className="h-fit p-3">
          <div className="mb-3 px-1">
            <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-ink-soft">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
              <div
                className="h-full rounded-full bg-brand transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <ol className="space-y-1">
            {onboardingSteps.map((item, index) => {
              const StepIcon = stepIcons[index] ?? Rocket;
              const complete = index < step;
              const active = index === step;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setStep(index)}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-sm px-2 py-2 text-left transition-colors",
                      active
                        ? "bg-brand-light text-[#8a6d00]"
                        : "text-ink-soft hover:bg-canvas",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                        complete
                          ? "bg-teal text-white"
                          : active
                            ? "bg-brand text-ink"
                            : "bg-black/5 text-ink-soft dark:bg-white/10",
                      )}
                    >
                      {complete ? <Check className="h-3 w-3" /> : index + 1}
                    </span>
                    <span className="flex items-center gap-1.5 text-[12px] font-semibold">
                      <StepIcon className="h-3.5 w-3.5" />
                      {item.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </Card>

        <Card className="flex min-h-[380px] flex-col">
          <CardContent className="flex flex-1 flex-col p-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-brand-light text-[#8a6d00]">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-[16px] font-extrabold text-ink">
                  {current.title}
                </h3>
                <p className="text-[12px] text-ink-soft">{current.description}</p>
              </div>
            </div>

            <div className="flex-1">
              {current.id === "language" ? (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={cn(
                        "rounded-md border px-3 py-3 text-[13px] font-semibold transition-all",
                        language === lang
                          ? "border-brand bg-brand-light text-[#8a6d00]"
                          : "border-line bg-surface text-ink-soft hover:border-brand/50",
                      )}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              ) : null}

              {current.id === "business" ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label>Business name</Label>
                    <Input placeholder="Sharma General Store" defaultValue="Sharma General Store" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Owner name</Label>
                    <Input placeholder="Your name" defaultValue="Soumya Deep" />
                  </div>
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label>Business description</Label>
                    <Input placeholder="A neighbourhood kirana store" />
                  </div>
                </div>
              ) : null}

              {current.id === "type" ? (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {businessTypes.map((type) => (
                    <button
                      key={type.name}
                      onClick={() => setBusinessType(type.name)}
                      className={cn(
                        "flex items-center gap-2 rounded-md border px-3 py-2.5 text-left text-[12px] font-semibold transition-all",
                        businessType === type.name
                          ? "border-brand bg-brand-light text-[#8a6d00]"
                          : "border-line bg-surface text-ink-soft hover:border-brand/50",
                      )}
                    >
                      <span className="text-lg">{type.emoji}</span>
                      {type.name}
                    </button>
                  ))}
                </div>
              ) : null}

              {current.id === "shop" ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label>Shop address</Label>
                    <Input placeholder="12, MG Road, Kolkata" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Phone</Label>
                    <Input placeholder="+91 98765 43210" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Opening hours</Label>
                    <Input placeholder="9:00 AM – 9:00 PM" />
                  </div>
                </div>
              ) : null}

              {current.id === "products" ? (
                <div className="space-y-3">
                  <div className="grid gap-2 sm:grid-cols-3">
                    {[
                      { name: "Parle-G Biscuit", price: 10 },
                      { name: "Tata Salt 1kg", price: 28 },
                      { name: "Amul Milk 500ml", price: 27 },
                    ].map((product) => (
                      <div
                        key={product.name}
                        className="rounded-sm border border-line bg-canvas p-2.5"
                      >
                        <p className="text-[12px] font-semibold text-ink">
                          {product.name}
                        </p>
                        <p className="text-[11px] text-ink-soft">
                          {formatCurrency(product.price)}
                        </p>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" size="sm">
                    <Package className="h-3.5 w-3.5" /> Import from spreadsheet
                  </Button>
                </div>
              ) : null}

              {current.id === "tax" ? (
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <Label>GSTIN (optional)</Label>
                    <Input placeholder="22AAAAA0000A1Z5" />
                  </div>
                  <div className="flex items-center justify-between rounded-sm border border-line p-3">
                    <div>
                      <p className="text-[13px] font-semibold text-ink">
                        Apply tax on bills
                      </p>
                      <p className="text-[11px] text-ink-soft">
                        Enable GST on taxable products.
                      </p>
                    </div>
                    <Switch checked={taxEnabled} onCheckedChange={setTaxEnabled} />
                  </div>
                </div>
              ) : null}

              {current.id === "customers" ? (
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <Label>Customer name</Label>
                    <Input placeholder="Rahul Verma" />
                  </div>
                  <Button variant="outline" size="sm">
                    <Users className="h-3.5 w-3.5" /> Use sample customers
                  </Button>
                </div>
              ) : null}

              {current.id === "backup" ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-sm border border-line p-3">
                    <div>
                      <p className="text-[13px] font-semibold text-ink">
                        Automatic cloud backup
                      </p>
                      <p className="text-[11px] text-ink-soft">
                        Back up your shop data safely.
                      </p>
                    </div>
                    <Switch checked={autoBackup} onCheckedChange={setAutoBackup} />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {["Hourly", "Daily", "Weekly"].map((frequency) => (
                      <button
                        key={frequency}
                        className="rounded-md border border-line bg-surface px-3 py-2 text-[12px] font-semibold text-ink-soft hover:border-brand/50"
                      >
                        {frequency}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {current.id === "sale" ? (
                <div className="rounded-md border border-line bg-canvas p-4">
                  <p className="text-[12px] font-semibold text-ink">
                    Try a guided sample sale
                  </p>
                  <div className="mt-2 space-y-1.5 text-[12px] text-ink-soft">
                    <p className="flex items-center justify-between">
                      <span>Parle-G Biscuit × 2</span>
                      <span className="font-semibold text-ink">{formatCurrency(20)}</span>
                    </p>
                    <p className="flex items-center justify-between">
                      <span>Amul Milk 500ml × 1</span>
                      <span className="font-semibold text-ink">{formatCurrency(27)}</span>
                    </p>
                    <div className="flex items-center justify-between border-t border-dashed border-line pt-2 text-[13px]">
                      <span className="font-bold text-ink">Total</span>
                      <span className="font-extrabold text-ink">
                        {formatCurrency(47)}
                      </span>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-line pt-3">
              <Button variant="ghost" onClick={back} disabled={step === 0}>
                <ChevronLeft /> Back
              </Button>
              <Button onClick={next}>
                {step === onboardingSteps.length - 1 ? (
                  <>
                    <Sparkles /> Finish setup
                  </>
                ) : (
                  <>
                    Continue <ChevronRight />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
