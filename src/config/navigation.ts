import {
  BarChart3,
  BookOpen,
  Boxes,
  FileText,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Truck,
  UserCog,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  /** Optional short badge shown next to the label. */
  badge?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

/**
 * Central navigation configuration.
 * Sidebar and header breadcrumbs both read from here — page components never
 * hard-code their own nav entries.
 */
export const navigation: NavGroup[] = [
  {
    label: "Overview",
    items: [
      {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    label: "Selling",
    items: [
      { title: "Products", href: "/products", icon: Package },
      { title: "Sales & POS", href: "/sales", icon: ShoppingCart },
      { title: "Inventory", href: "/inventory", icon: Boxes },
      { title: "Customers", href: "/customers", icon: Users },
    ],
  },
  {
    label: "Purchasing",
    items: [
      { title: "Purchases", href: "/purchases", icon: ShoppingBag },
      { title: "Suppliers", href: "/suppliers", icon: Truck },
      { title: "Expenses", href: "/expenses", icon: Wallet },
    ],
  },
  {
    label: "Accounting",
    items: [
      { title: "Invoices", href: "/invoices", icon: FileText },
      { title: "Ledger", href: "/ledger", icon: BookOpen },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { title: "Analytics", href: "/analytics", icon: BarChart3 },
      { title: "DUKANO AI", href: "/ai", icon: Sparkles, badge: "AI" },
    ],
  },
  {
    label: "Organization",
    items: [{ title: "Staff", href: "/staff", icon: UserCog }],
  },
];

/** Footer items rendered below the main groups. */
export const footerNavigation: NavItem[] = [
  { title: "Settings", href: "/settings", icon: Settings },
];

/** Flattened lookup used for headers/breadcrumbs. */
export function findNavItem(href: string): NavItem | undefined {
  for (const group of navigation) {
    const item = group.items.find((entry) => entry.href === href);
    if (item) return item;
  }
  return footerNavigation.find((entry) => entry.href === href);
}
