"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, PanelLeftClose } from "lucide-react";

import { Button } from "@/components/ui/button";
import { NotificationMenu } from "@/components/layout/notification-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { UserMenu } from "@/components/layout/user-menu";
import { SearchInput } from "@/components/shared/search-input";
import { getNavItem } from "@/config/navigation";

export type HeaderProps = {
  onOpenMobile: () => void;
  onToggleCollapse: () => void;
};

export function Header({ onOpenMobile, onToggleCollapse }: HeaderProps) {
  const pathname = usePathname();
  const current = getNavItem(pathname);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/85 backdrop-blur-md">
      <div className="flex h-16 items-center gap-2 px-4 sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open sidebar"
          onClick={onOpenMobile}
        >
          <Menu className="h-5 w-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="hidden lg:inline-flex"
          aria-label="Toggle sidebar"
          onClick={onToggleCollapse}
        >
          <PanelLeftClose className="h-5 w-5" />
        </Button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[12px] text-ink-soft">
            <Link href="/dashboard" className="hover:text-ink">
              DUKANO
            </Link>
            <span>/</span>
            <span className="truncate font-semibold text-ink">
              {current?.title ?? "Dashboard"}
            </span>
          </div>
        </div>

        <div className="hidden w-full max-w-xs md:block">
          <SearchInput
            placeholder="Search products, customers, invoices..."
            aria-label="Global search"
          />
        </div>

        <div className="flex items-center gap-0.5">
          <NotificationMenu />
          <ThemeToggle />
          <div className="ml-1">
            <UserMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
