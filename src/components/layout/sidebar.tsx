"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronsLeft, ChevronsRight, Zap } from "lucide-react";
import { cn } from "cn";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CheckIcon } from "lucide-react";
import { footerNavigation, navigation } from "@/config/navigation";
import { branches } from "@/lib/data";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onNavigate?: () => void;
  /** Hide the collapse control (e.g. in the mobile drawer, where width is fixed). */
  showCollapse?: boolean;
}

export function Sidebar({ collapsed, onToggle, onNavigate, showCollapse = true }: SidebarProps) {
  const pathname = usePathname();

  const handleNavigate = () => {
    onNavigate?.();
  };

  return (
    <div className="flex h-full w-full flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
      <div className="flex h-16 items-center gap-2 px-4">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Zap className="size-5" />
        </div>
        {!collapsed && (
          <div className="flex flex-col leading-tight overflow-hidden">
            <span className="text-base font-bold tracking-tight">DUKANO</span>
            <span className="text-[11px] text-muted-foreground truncate">
              Smart Retail Management
            </span>
          </div>
        )}
      </div>

      <div className="px-3">
        <BusinessSwitcher collapsed={collapsed} />
      </div>

      <ScrollArea className="flex-1 px-3">
        <nav className="flex flex-col gap-5 py-3" aria-label="Main navigation">
          {navigation.map((group) => (
            <div key={group.label}>
              {!collapsed && (
                <p className="px-3 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {group.label}
                </p>
              )}
              <ul className="flex flex-col gap-1">
                {group.items.map((item) => {
                  const active =
                    pathname === item.href || pathname.startsWith(`${item.href}/`);
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={handleNavigate}
                        title={collapsed ? item.title : undefined}
                        className={cn(
                          "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                          active &&
                            "bg-sidebar-accent text-sidebar-accent-foreground"
                        )}
                      >
                        <Icon
                          className="size-4 shrink-0"
                          aria-hidden="true"
                        />
                        {!collapsed && (
                          <>
                            <span className="flex-1 truncate">{item.title}</span>
                            {item.badge && (
                              <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-primary-foreground">
                                {item.badge}
                              </span>
                            )}
                          </>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </ScrollArea>

      <Separator />
      <div className="flex flex-col gap-1 p-3">
        {footerNavigation.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={handleNavigate}
              title={collapsed ? item.title : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                active && "bg-sidebar-accent text-sidebar-accent-foreground"
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              {!collapsed && <span className="flex-1 truncate">{item.title}</span>}
            </Link>
          );
        })}

        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className={cn(
            "justify-start gap-3 px-3 text-muted-foreground",
            !showCollapse && "hidden"
          )}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronsRight className="size-4 shrink-0" aria-hidden="true" />
          ) : (
            <ChevronsLeft className="size-4 shrink-0" aria-hidden="true" />
          )}
          {!collapsed && <span>Collapse</span>}
        </Button>
      </div>
    </div>
  );
}

function BusinessSwitcher({ collapsed }: { collapsed: boolean }) {
  const [current, setCurrent] = React.useState(branches[0]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="h-auto w-full justify-start gap-3 px-3 py-2 text-left"
          title={collapsed ? `${current.name} · ${current.location}` : undefined}
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <Zap className="size-4" />
          </div>
          {!collapsed && (
            <span className="flex min-w-0 flex-1 flex-col leading-tight">
              <span className="truncate text-sm font-medium">{current.name}</span>
              <span className="truncate text-xs text-muted-foreground">
                {current.location}
              </span>
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" side="bottom" className="w-56">
        <DropdownMenuLabel>Switch branch</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {branches.map((branch) => (
          <DropdownMenuItem
            key={branch.id}
            onClick={() => setCurrent(branch)}
            className={cn(
              "flex items-center gap-3",
              branch.id === current.id && "bg-sidebar-accent"
            )}
          >
            <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <Zap className="size-3.5" />
            </div>
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-sm font-medium">{branch.name}</span>
              <span className="truncate text-xs text-muted-foreground">
                {branch.location}
              </span>
            </span>
            {branch.id === current.id && (
              <CheckIcon className="ml-auto size-4 shrink-0 text-primary" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
