/** Core domain types used by mock data and shared components. */

export interface Stat {
  label: string;
  value: string;
  /** Formatted change vs previous period, e.g. "+12.4%" */
  change?: string;
  trend?: "up" | "down" | "neutral";
}

export interface Transaction {
  id: string;
  customer: string;
  amount: number;
  status: "paid" | "pending" | "refunded";
  date: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  stock: number;
  reorderLevel: number;
  price: number;
}

export interface SalesPoint {
  date: string;
  sales: number;
  profit: number;
}

export interface BusinessBranch {
  id: string;
  name: string;
  location: string;
}
