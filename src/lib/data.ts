export type ProductStatus = "in-stock" | "low-stock" | "out-of-stock";

export type Product = {
  id: string;
  name: string;
  category: string;
  sku: string;
  price: number;
  cost: number;
  stock: number;
  unit: string;
  emoji: string;
  tint: string;
  status: ProductStatus;
};

export type Customer = {
  id: string;
  name: string;
  phone: string;
  outstanding: number;
  totalPurchases: number;
  lastTransaction: string;
  loyalty: number;
  initials: string;
  tint: string;
};

export type Transaction = {
  id: string;
  customer: string;
  amount: number;
  method: "UPI" | "Cash" | "Card";
  status: "Paid" | "Pending" | "Refunded";
  time: string;
};

export type Supplier = {
  id: string;
  name: string;
  contact: string;
  outstanding: number;
  lastOrder: string;
  tint: string;
};

export type Expense = {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  tint: string;
  emoji: string;
};

export type Invoice = {
  id: string;
  number: string;
  customer: string;
  amount: number;
  date: string;
  status: "Paid" | "Pending" | "Overdue";
};

export type StaffMember = {
  id: string;
  name: string;
  role: string;
  phone: string;
  status: "Active" | "Invited" | "Suspended";
  initials: string;
  tint: string;
};

export const categories = [
  { name: "All", emoji: "🛍️" },
  { name: "Grocery", emoji: "🥛" },
  { name: "Beverages", emoji: "🥤" },
  { name: "Snacks", emoji: "🍪" },
  { name: "Dairy", emoji: "🧀" },
  { name: "Personal Care", emoji: "🧴" },
  { name: "Household", emoji: "🧹" },
  { name: "Stationery", emoji: "✏️" },
  { name: "Electronics", emoji: "🔌" },
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Amul Taaza Toned Milk 1L",
    category: "Dairy",
    sku: "DUK-DRY-1001",
    price: 74,
    cost: 66,
    stock: 48,
    unit: "1 L",
    emoji: "🥛",
    tint: "#E8F4FF",
    status: "in-stock",
  },
  {
    id: "p2",
    name: "Tata Salt 1kg",
    category: "Grocery",
    sku: "DUK-GRC-1002",
    price: 28,
    cost: 24,
    stock: 120,
    unit: "1 kg",
    emoji: "🧂",
    tint: "#FFF4B8",
    status: "in-stock",
  },
  {
    id: "p3",
    name: "Maggi 2-Minute Noodles 70g",
    category: "Snacks",
    sku: "DUK-SNK-1003",
    price: 14,
    cost: 11,
    stock: 8,
    unit: "70 g",
    emoji: "🍜",
    tint: "#FFE8D6",
    status: "low-stock",
  },
  {
    id: "p4",
    name: "Coca-Cola 750ml",
    category: "Beverages",
    sku: "DUK-BEV-1004",
    price: 40,
    cost: 34,
    stock: 64,
    unit: "750 ml",
    emoji: "🥤",
    tint: "#FFE1E1",
    status: "in-stock",
  },
  {
    id: "p5",
    name: "Parle-G Biscuits 250g",
    category: "Snacks",
    sku: "DUK-SNK-1005",
    price: 30,
    cost: 25,
    stock: 0,
    unit: "250 g",
    emoji: "🍪",
    tint: "#FFF4B8",
    status: "out-of-stock",
  },
  {
    id: "p6",
    name: "Colgate Strong Teeth 100g",
    category: "Personal Care",
    sku: "DUK-PC-1006",
    price: 62,
    cost: 52,
    stock: 34,
    unit: "100 g",
    emoji: "🦷",
    tint: "#E8F4FF",
    status: "in-stock",
  },
  {
    id: "p7",
    name: "Surf Excel Easy Wash 1kg",
    category: "Household",
    sku: "DUK-HH-1007",
    price: 110,
    cost: 96,
    stock: 12,
    unit: "1 kg",
    emoji: "🧼",
    tint: "#E5F7F0",
    status: "low-stock",
  },
  {
    id: "p8",
    name: "Fortune Sunflower Oil 1L",
    category: "Grocery",
    sku: "DUK-GRC-1008",
    price: 145,
    cost: 132,
    stock: 27,
    unit: "1 L",
    emoji: "🌻",
    tint: "#FFF4B8",
    status: "in-stock",
  },
  {
    id: "p9",
    name: "Red Label Tea 250g",
    category: "Beverages",
    sku: "DUK-BEV-1009",
    price: 135,
    cost: 118,
    stock: 19,
    unit: "250 g",
    emoji: "🍵",
    tint: "#FFE8D6",
    status: "in-stock",
  },
  {
    id: "p10",
    name: "Classmate Notebook 172pg",
    category: "Stationery",
    sku: "DUK-STA-1010",
    price: 45,
    cost: 36,
    stock: 76,
    unit: "1 pc",
    emoji: "📒",
    tint: "#E8F4FF",
    status: "in-stock",
  },
  {
    id: "p11",
    name: "Dettol Handwash 200ml",
    category: "Personal Care",
    sku: "DUK-PC-1011",
    price: 89,
    cost: 74,
    stock: 5,
    unit: "200 ml",
    emoji: "🧴",
    tint: "#E5F7F0",
    status: "low-stock",
  },
  {
    id: "p12",
    name: "USB-C Fast Charger 20W",
    category: "Electronics",
    sku: "DUK-ELC-1012",
    price: 499,
    cost: 380,
    stock: 14,
    unit: "1 pc",
    emoji: "🔌",
    tint: "#F0EAFF",
    status: "in-stock",
  },
];

export const customers: Customer[] = [
  {
    id: "c1",
    name: "Rahul Sharma",
    phone: "+91 98765 43210",
    outstanding: 1240,
    totalPurchases: 18450,
    lastTransaction: "Today, 11:20 AM",
    loyalty: 320,
    initials: "RS",
    tint: "#FFF4B8",
  },
  {
    id: "c2",
    name: "Priya Verma",
    phone: "+91 99887 76655",
    outstanding: 0,
    totalPurchases: 9210,
    lastTransaction: "Today, 9:05 AM",
    loyalty: 180,
    initials: "PV",
    tint: "#E8F4FF",
  },
  {
    id: "c3",
    name: "Amit Patel",
    phone: "+91 90000 12345",
    outstanding: 3200,
    totalPurchases: 41200,
    lastTransaction: "Yesterday, 6:40 PM",
    loyalty: 610,
    initials: "AP",
    tint: "#E5F7F0",
  },
  {
    id: "c4",
    name: "Sneha Iyer",
    phone: "+91 91234 56789",
    outstanding: 450,
    totalPurchases: 6740,
    lastTransaction: "Yesterday, 2:15 PM",
    loyalty: 95,
    initials: "SI",
    tint: "#FFE8D6",
  },
  {
    id: "c5",
    name: "Vikram Singh",
    phone: "+91 90909 80808",
    outstanding: 0,
    totalPurchases: 23800,
    lastTransaction: "2 days ago",
    loyalty: 440,
    initials: "VS",
    tint: "#F0EAFF",
  },
];

export const transactions: Transaction[] = [
  {
    id: "t1",
    customer: "Rahul Sharma",
    amount: 860,
    method: "UPI",
    status: "Paid",
    time: "11:20 AM",
  },
  {
    id: "t2",
    customer: "Priya Verma",
    amount: 340,
    method: "Cash",
    status: "Paid",
    time: "9:05 AM",
  },
  {
    id: "t3",
    customer: "Amit Patel",
    amount: 1240,
    method: "Card",
    status: "Pending",
    time: "Yesterday",
  },
  {
    id: "t4",
    customer: "Sneha Iyer",
    amount: 450,
    method: "UPI",
    status: "Paid",
    time: "Yesterday",
  },
  {
    id: "t5",
    customer: "Vikram Singh",
    amount: 210,
    method: "Cash",
    status: "Refunded",
    time: "2 days ago",
  },
];

export const suppliers: Supplier[] = [
  {
    id: "s1",
    name: "Balaji Distributors",
    contact: "+91 98111 22334",
    outstanding: 12400,
    lastOrder: "2 days ago",
    tint: "#FFF4B8",
  },
  {
    id: "s2",
    name: "Shree Dairy Supply",
    contact: "+91 90222 33445",
    outstanding: 0,
    lastOrder: "Today",
    tint: "#E8F4FF",
  },
  {
    id: "s3",
    name: "Metro FMCG Traders",
    contact: "+91 93333 44556",
    outstanding: 8600,
    lastOrder: "5 days ago",
    tint: "#E5F7F0",
  },
  {
    id: "s4",
    name: "Om Electronics Hub",
    contact: "+91 94444 55667",
    outstanding: 4200,
    lastOrder: "1 week ago",
    tint: "#F0EAFF",
  },
];

export const expenses: Expense[] = [
  {
    id: "e1",
    title: "Shop Rent — December",
    category: "Rent",
    amount: 25000,
    date: "01 Dec 2026",
    tint: "#FFF4B8",
    emoji: "🏪",
  },
  {
    id: "e2",
    title: "Electricity Bill",
    category: "Utilities",
    amount: 3480,
    date: "03 Dec 2026",
    tint: "#E8F4FF",
    emoji: "💡",
  },
  {
    id: "e3",
    title: "Staff Salary — Ramesh",
    category: "Salary",
    amount: 14000,
    date: "05 Dec 2026",
    tint: "#E5F7F0",
    emoji: "👤",
  },
  {
    id: "e4",
    title: "Delivery Van Fuel",
    category: "Transport",
    amount: 2200,
    date: "05 Dec 2026",
    tint: "#FFE8D6",
    emoji: "⛽",
  },
  {
    id: "e5",
    title: "Packaging Material",
    category: "Supplies",
    amount: 1650,
    date: "04 Dec 2026",
    tint: "#F0EAFF",
    emoji: "📦",
  },
];

export const invoices: Invoice[] = [
  {
    id: "i1",
    number: "DUK-INV-2041",
    customer: "Rahul Sharma",
    amount: 860,
    date: "06 Dec 2026",
    status: "Paid",
  },
  {
    id: "i2",
    number: "DUK-INV-2040",
    customer: "Amit Patel",
    amount: 1240,
    date: "05 Dec 2026",
    status: "Pending",
  },
  {
    id: "i3",
    number: "DUK-INV-2039",
    customer: "Priya Verma",
    amount: 340,
    date: "05 Dec 2026",
    status: "Paid",
  },
  {
    id: "i4",
    number: "DUK-INV-2038",
    customer: "Vikram Singh",
    amount: 2180,
    date: "02 Dec 2026",
    status: "Overdue",
  },
  {
    id: "i5",
    number: "DUK-INV-2037",
    customer: "Sneha Iyer",
    amount: 450,
    date: "01 Dec 2026",
    status: "Paid",
  },
];

export const staff: StaffMember[] = [
  {
    id: "st1",
    name: "Ramesh Kumar",
    role: "Store Manager",
    phone: "+91 98765 11111",
    status: "Active",
    initials: "RK",
    tint: "#FFF4B8",
  },
  {
    id: "st2",
    name: "Anita Desai",
    role: "Cashier",
    phone: "+91 98765 22222",
    status: "Active",
    initials: "AD",
    tint: "#E8F4FF",
  },
  {
    id: "st3",
    name: "Suresh Yadav",
    role: "Stock Keeper",
    phone: "+91 98765 33333",
    status: "Active",
    initials: "SY",
    tint: "#E5F7F0",
  },
  {
    id: "st4",
    name: "Neha Gupta",
    role: "Sales Associate",
    phone: "+91 98765 44444",
    status: "Invited",
    initials: "NG",
    tint: "#FFE8D6",
  },
];

export const weeklySales = [
  { day: "Mon", value: 18400 },
  { day: "Tue", value: 22100 },
  { day: "Wed", value: 19800 },
  { day: "Thu", value: 26400 },
  { day: "Fri", value: 31200 },
  { day: "Sat", value: 38600 },
  { day: "Sun", value: 27800 },
];

export const categorySplit = [
  { name: "Grocery", value: 34, color: "#F9C80E" },
  { name: "Dairy", value: 22, color: "#16A6A1" },
  { name: "Snacks", value: 18, color: "#F2994A" },
  { name: "Beverages", value: 14, color: "#168A55" },
  { name: "Others", value: 12, color: "#7C6BFF" },
];

export type PurchaseOrder = {
  id: string;
  number: string;
  supplier: string;
  items: number;
  amount: number;
  date: string;
  status: "Received" | "Pending" | "Partial";
};

export const purchaseOrders: PurchaseOrder[] = [
  {
    id: "po1",
    number: "PO-3041",
    supplier: "Balaji Distributors",
    items: 18,
    amount: 24600,
    date: "06 Dec 2026",
    status: "Received",
  },
  {
    id: "po2",
    number: "PO-3040",
    supplier: "Shree Dairy Supply",
    items: 6,
    amount: 8400,
    date: "06 Dec 2026",
    status: "Received",
  },
  {
    id: "po3",
    number: "PO-3039",
    supplier: "Metro FMCG Traders",
    items: 24,
    amount: 31200,
    date: "05 Dec 2026",
    status: "Partial",
  },
  {
    id: "po4",
    number: "PO-3038",
    supplier: "Om Electronics Hub",
    items: 9,
    amount: 18700,
    date: "03 Dec 2026",
    status: "Pending",
  },
  {
    id: "po5",
    number: "PO-3037",
    supplier: "Balaji Distributors",
    items: 12,
    amount: 15900,
    date: "01 Dec 2026",
    status: "Received",
  },
];

export type StockMovement = {
  id: string;
  product: string;
  type: "In" | "Out" | "Adjustment";
  qty: number;
  note: string;
  date: string;
};

export const stockMovements: StockMovement[] = [
  {
    id: "sm1",
    product: "Amul Taaza Toned Milk 1L",
    type: "In",
    qty: 60,
    note: "Purchase PO-3040",
    date: "Today, 8:10 AM",
  },
  {
    id: "sm2",
    product: "Maggi 2-Minute Noodles 70g",
    type: "Out",
    qty: 24,
    note: "Counter sales",
    date: "Today, 12:40 PM",
  },
  {
    id: "sm3",
    product: "Surf Excel Easy Wash 1kg",
    type: "Adjustment",
    qty: -2,
    note: "Damaged stock",
    date: "Yesterday, 6:30 PM",
  },
  {
    id: "sm4",
    product: "Coca-Cola 750ml",
    type: "In",
    qty: 48,
    note: "Purchase PO-3041",
    date: "Yesterday, 9:15 AM",
  },
  {
    id: "sm5",
    product: "Parle-G Biscuits 250g",
    type: "Out",
    qty: 36,
    note: "Counter sales",
    date: "2 days ago",
  },
];

export type LedgerEntry = {
  id: string;
  party: string;
  type: "Customer" | "Supplier";
  debit: number;
  credit: number;
  balance: number;
  date: string;
};

export const ledgerEntries: LedgerEntry[] = [
  {
    id: "le1",
    party: "Rahul Sharma",
    type: "Customer",
    debit: 1240,
    credit: 0,
    balance: 1240,
    date: "06 Dec 2026",
  },
  {
    id: "le2",
    party: "Amit Patel",
    type: "Customer",
    debit: 3200,
    credit: 500,
    balance: 2700,
    date: "05 Dec 2026",
  },
  {
    id: "le3",
    party: "Balaji Distributors",
    type: "Supplier",
    debit: 0,
    credit: 12400,
    balance: 12400,
    date: "04 Dec 2026",
  },
  {
    id: "le4",
    party: "Priya Verma",
    type: "Customer",
    debit: 340,
    credit: 340,
    balance: 0,
    date: "04 Dec 2026",
  },
  {
    id: "le5",
    party: "Metro FMCG Traders",
    type: "Supplier",
    debit: 0,
    credit: 8600,
    balance: 8600,
    date: "02 Dec 2026",
  },
];

export const monthlySales = [
  { month: "Jul", sales: 142000, profit: 34000 },
  { month: "Aug", sales: 168000, profit: 41000 },
  { month: "Sep", sales: 155000, profit: 38000 },
  { month: "Oct", sales: 196000, profit: 49000 },
  { month: "Nov", sales: 221000, profit: 56000 },
  { month: "Dec", sales: 184400, profit: 46200 },
];

export const topProducts = [
  { name: "Amul Milk 1L", units: 412, revenue: 30488 },
  { name: "Tata Salt 1kg", units: 356, revenue: 9968 },
  { name: "Coca-Cola 750ml", units: 288, revenue: 11520 },
  { name: "Maggi Noodles", units: 264, revenue: 3696 },
  { name: "Fortune Oil 1L", units: 142, revenue: 20590 },
];

export const expenseBreakdown = [
  { name: "Rent", value: 25000, color: "#F9C80E" },
  { name: "Salary", value: 14000, color: "#16A6A1" },
  { name: "Utilities", value: 3480, color: "#F2994A" },
  { name: "Transport", value: 2200, color: "#168A55" },
  { name: "Supplies", value: 1650, color: "#7C6BFF" },
];
