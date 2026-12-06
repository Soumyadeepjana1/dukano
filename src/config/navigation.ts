import {
  BarChart3,
  Bot,
  BookOpen,
  Boxes,
  Building2,
  Cpu,
  CreditCard,
  Factory,
  Globe2,
  LayoutDashboard,
  LineChart,
  Package,
  Puzzle,
  Radar,
  ReceiptText,
  Rocket,
  Server,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Truck,
  UserCog,
  Users,
  Wallet,
  WifiOff,
  Workflow,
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
      {
        title: "Command Centre",
        href: "/command-centre",
        icon: Radar,
        description: "Central control tower for your business",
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
      {
        title: "Finance",
        href: "/finance",
        icon: LineChart,
        description: "Cash-flow, ageing and profitability",
      },
    ],
  },
  {
    label: "Intelligence",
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
      {
        title: "AI Agents",
        href: "/ai-agents",
        icon: Bot,
        description: "Specialised business assistants",
      },
      {
        title: "Automation",
        href: "/automation",
        icon: Workflow,
        description: "Rules, triggers and automated actions",
      },
    ],
  },
  {
    label: "Commerce",
    items: [
      {
        title: "Omnichannel",
        href: "/commerce",
        icon: Globe2,
        description: "Online orders and unified inventory",
      },
      {
        title: "Workspaces",
        href: "/workspaces",
        icon: Building2,
        description: "Manage multiple businesses",
      },
    ],
  },
  {
    label: "Platform",
    items: [
      {
        title: "Devices",
        href: "/devices",
        icon: Cpu,
        description: "Printers, scanners and integrations",
      },
      {
        title: "Plugins",
        href: "/plugins",
        icon: Puzzle,
        description: "Industry-specific modules",
      },
      {
        title: "Offline",
        href: "/offline",
        icon: WifiOff,
        description: "Sync queue and reliability status",
      },
      {
        title: "Privacy",
        href: "/privacy",
        icon: ShieldCheck,
        description: "Data export, sessions and controls",
      },
      {
        title: "Plans",
        href: "/plans",
        icon: CreditCard,
        description: "Subscription plans and usage",
      },
      {
        title: "Admin",
        href: "/admin",
        icon: Server,
        description: "Support, health and operations",
      },
      {
        title: "Onboarding",
        href: "/onboarding",
        icon: Rocket,
        description: "Guided setup wizard",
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
