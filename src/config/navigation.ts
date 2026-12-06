import {
  BarChart3,
  BookOpen,
  Boxes,
  Factory,
  LayoutDashboard,
  Package,
  ReceiptText,
  Settings,
  ShoppingCart,
  Sparkles,
  Truck,
  UserCog,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  description: string;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

export const navigation: NavGroup[] = [
  {
    label: "Overview",
    items: [
      {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        description: "Business overview and key metrics",
      },
    ],
  },
  {
    label: "Catalog",
    items: [
      {
        title: "Products",
        href: "/products",
        icon: Package,
        description: "Manage products, categories and pricing",
      },
      {
        title: "Inventory",
        href: "/inventory",
        icon: Boxes,
        description: "Track stock levels and movements",
      },
    ],
  },
  {
    label: "Sales",
    items: [
      {
        title: "Sales & POS",
        href: "/sales",
        icon: ShoppingCart,
        description: "Bill customers and manage the point of sale",
      },
      {
        title: "Customers",
        href: "/customers",
        icon: Users,
        description: "Customer profiles, dues and loyalty",
      },
      {
        title: "Invoices",
        href: "/invoices",
        icon: ReceiptText,
        description: "Sales invoices, returns and refunds",
      },
    ],
  },
  {
    label: "Operations",
    items: [
      {
        title: "Purchases",
        href: "/purchases",
        icon: Truck,
        description: "Purchase orders and stock intake",
      },
      {
        title: "Suppliers",
        href: "/suppliers",
        icon: Factory,
        description: "Supplier records and balances",
      },
      {
        title: "Expenses",
        href: "/expenses",
        icon: Wallet,
        description: "Track and categorise business expenses",
      },
      {
        title: "Ledger",
        href: "/ledger",
        icon: BookOpen,
        description: "Customer and supplier ledgers",
      },
    ],
  },
  {
    label: "Insights",
    items: [
      {
        title: "Analytics",
        href: "/analytics",
        icon: BarChart3,
        description: "Reports and business performance",
      },
      {
        title: "DUKANO AI",
        href: "/ai",
        icon: Sparkles,
        description: "AI-powered business insights",
      },
    ],
  },
  {
    label: "Manage",
    items: [
      {
        title: "Staff Management",
        href: "/staff",
        icon: UserCog,
        description: "Team accounts, roles and permissions",
      },
      {
        title: "Settings",
        href: "/settings",
        icon: Settings,
        description: "Business profile and preferences",
      },
    ],
  },
];

export const allNavItems: NavItem[] = navigation.flatMap(
  (group) => group.items,
);

export function getNavItem(pathname: string): NavItem | undefined {
  return allNavItems.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  );
}
