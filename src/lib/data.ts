import type {
  BusinessBranch,
  Product,
  SalesPoint,
  Stat,
  Transaction,
} from "@/types";

/**
 * Mock data for the frontend foundation.
 * All values are clearly fictional — no real business information.
 */

export const branches: BusinessBranch[] = [
  { id: "b1", name: "Main Branch", location: "MG Road" },
  { id: "b2", name: "Station Road", location: "Station Road" },
  { id: "b3", name: "Market Street", location: "Market Street" },
];

export const dashboardStats: Stat[] = [
  { label: "Total Sales", value: "₹4,82,900", change: "+12.4%", trend: "up" },
  { label: "Total Profit", value: "₹1,24,680", change: "+8.1%", trend: "up" },
  { label: "Total Expenses", value: "₹96,340", change: "-3.2%", trend: "down" },
  { label: "Stock Value", value: "₹8,71,250", change: "+1.9%", trend: "up" },
];

export const salesOverview: SalesPoint[] = [
  { date: "Mon", sales: 18400, profit: 5200 },
  { date: "Tue", sales: 21600, profit: 6100 },
  { date: "Wed", sales: 19800, profit: 5400 },
  { date: "Thu", sales: 24300, profit: 6900 },
  { date: "Fri", sales: 28700, profit: 8200 },
  { date: "Sat", sales: 31400, profit: 9100 },
  { date: "Sun", sales: 27800, profit: 7800 },
];

export const recentTransactions: Transaction[] = [
  { id: "TXN-1042", customer: "Rahul Sharma", amount: 1240, status: "paid", date: "Today, 4:20 PM" },
  { id: "TXN-1041", customer: "Priya Patel", amount: 860, status: "pending", date: "Today, 3:55 PM" },
  { id: "TXN-1040", customer: "Amit Verma", amount: 3200, status: "paid", date: "Today, 2:40 PM" },
  { id: "TXN-1039", customer: "Sneha Iyer", amount: 540, status: "refunded", date: "Today, 1:15 PM" },
  { id: "TXN-1038", customer: "Vikram Singh", amount: 1980, status: "paid", date: "Today, 12:05 PM" },
  { id: "TXN-1037", customer: "Kavita Rao", amount: 430, status: "pending", date: "Yesterday, 7:30 PM" },
];

export const lowStockProducts: Product[] = [
  { id: "P-001", name: "Basmati Rice 5kg", sku: "GRN-1001", stock: 4, reorderLevel: 10, price: 520 },
  { id: "P-002", name: "Sunflower Oil 1L", sku: "GRN-1002", stock: 6, reorderLevel: 15, price: 145 },
  { id: "P-003", name: "Wheat Flour 10kg", sku: "GRN-1003", stock: 2, reorderLevel: 8, price: 480 },
  { id: "P-004", name: "Masala Tea 250g", sku: "GRN-1004", stock: 7, reorderLevel: 12, price: 180 },
  { id: "P-005", name: "Sugar 5kg", sku: "GRN-1005", stock: 3, reorderLevel: 10, price: 165 },
];

export const quickActions = [
  { label: "New Sale", href: "/sales", icon: "ShoppingCart" },
  { label: "Add Product", href: "/products", icon: "Package" },
  { label: "New Purchase", href: "/purchases", icon: "ShoppingBag" },
  { label: "Add Expense", href: "/expenses", icon: "Wallet" },
] as const;
