"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronsLeft,
  ChevronsRight,
  LogOut,
  Store,
  X,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { navigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export type SidebarProps = {
  collapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onToggleCollapse: () => void;
};

export function Sidebar({
  collapsed,
  mobileOpen,
  onCloseMobile,
  onToggleCollapse,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-line bg-surface transition-all duration-200",
        collapsed ? "lg:w-[84px]" : "lg:w-[280px]",
        mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
      )}
    >
      {/* Brand */}
      <div
        className={cn(
          "flex h-16 shrink-0 items-center gap-2.5 border-b border-line px-4",
          collapsed && "lg:justify-center lg:px-2",
        )}
      >
        <Link
          href="/dashboard"
          className="flex min-w-0 items-center gap-2.5"
          onClick={onCloseMobile}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-brand text-base font-black text-[#202124] shadow-sm">
            D
          </span>
          <span className={cn("min-w-0 leading-tight", collapsed && "lg:hidden")}>
            <span className="block truncate text-[15px] font-extrabold tracking-tight text-ink">
              DUKANO
            </span>
            <span className="block truncate text-[10px] font-medium uppercase tracking-wider text-ink-soft">
              Retail OS
            </span>
          </span>
        </Link>

        <div className="ml-auto flex items-center">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 lg:hidden"
            aria-label="Close menu"
            onClick={onCloseMobile}
          >
            <X className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={cn("hidden h-8 w-8 lg:flex", collapsed && "lg:hidden")}
            aria-label="Collapse sidebar"
            onClick={onToggleCollapse}
          >
            <ChevronsLeft className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {collapsed ? (
        <div className="hidden justify-center pt-3 lg:flex">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            aria-label="Expand sidebar"
            onClick={onToggleCollapse}
          >
            <ChevronsRight className="h-4 w-4" />
          </Button>
        </div>
      ) : null}

      {/* Business switcher */}
      <div className={cn("px-3 pt-3", collapsed && "lg:px-2")}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className={cn(
                "flex w-full items-center gap-2.5 rounded-md border border-line bg-canvas px-2.5 py-2 text-left transition-colors hover:bg-black/[0.03] dark:hover:bg-white/5",
                collapsed && "lg:justify-center lg:px-1.5",
              )}
              aria-label="Switch business"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-brand-light text-[#8a6d00]">
                <Store className="h-4 w-4" />
              </span>
              <span className={cn("min-w-0 flex-1", collapsed && "lg:hidden")}>
                <span className="block truncate text-[12px] font-bold text-ink">
                  {siteConfig.business.name}
                </span>
                <span className="block truncate text-[10px] text-ink-soft">
                  {siteConfig.business.branch}
                </span>
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-ink-soft",
                  collapsed && "lg:hidden",
                )}
              />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-64">
            <DropdownMenuLabel>Switch business</DropdownMenuLabel>
            <DropdownMenuItem>
              <Store /> {siteConfig.business.name}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-ink-soft">
              + Add new business
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Navigation */}
      <nav className="no-scrollbar mt-3 flex-1 overflow-y-auto px-3 pb-3">
        {navigation.map((group) => (
          <div key={group.label} className="mb-4 last:mb-0">
            <p
              className={cn(
                "px-2.5 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-ink-soft/80",
                collapsed && "lg:hidden",
              )}
            >
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onCloseMobile}
                    title={collapsed ? item.title : undefined}
                    className={cn(
                      "group flex items-center gap-2.5 rounded-sm px-2.5 py-2 text-[13px] font-medium transition-colors",
                      active
                        ? "bg-brand-light font-semibold text-[#202124] dark:bg-brand/15 dark:text-brand"
                        : "text-ink-soft hover:bg-black/[0.04] hover:text-ink dark:hover:bg-white/5",
                      collapsed && "lg:justify-center lg:px-2",
                    )}
                  >
                    <item.icon
                      className={cn(
                        "h-[18px] w-[18px] shrink-0",
                        active ? "text-[#8a6d00] dark:text-brand" : undefined,
                      )}
                    />
                    <span className={cn("truncate", collapsed && "lg:hidden")}>
                      {item.title}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User area */}
      <div
        className={cn(
          "shrink-0 border-t border-line p-3",
          collapsed && "lg:px-2",
        )}
      >
        <div
          className={cn(
            "flex items-center gap-2.5 rounded-md px-1.5 py-1.5",
            collapsed && "lg:justify-center lg:px-0",
          )}
        >
          <Avatar className="h-9 w-9 shrink-0">
            <AvatarFallback>{siteConfig.user.initials}</AvatarFallback>
          </Avatar>
          <div className={cn("min-w-0 flex-1", collapsed && "lg:hidden")}>
            <p className="truncate text-[12px] font-bold text-ink">
              {siteConfig.user.name}
            </p>
            <p className="truncate text-[10px] text-ink-soft">
              {siteConfig.user.role} · {siteConfig.user.email}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className={cn("h-8 w-8", collapsed && "lg:hidden")}
            aria-label="Log out"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </aside>
  );
}
