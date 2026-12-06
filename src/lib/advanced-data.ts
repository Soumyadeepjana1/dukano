export type AutomationRule = {
  id: string;
  name: string;
  trigger: string;
  condition: string;
  action: string;
  enabled: boolean;
  lastRun: string;
  runs: number;
};

export const automationRules: AutomationRule[] = [
  {
    id: "ar1",
    name: "Low stock alert",
    trigger: "Stock level changes",
    condition: "Quantity < reorder level",
    action: "Create low-stock alert and notify owner",
    enabled: true,
    lastRun: "12 min ago",
    runs: 248,
  },
  {
    id: "ar2",
    name: "Overdue payment reminder",
    trigger: "Daily at 10:00 AM",
    condition: "Customer due older than 15 days",
    action: "Notify owner with customer list",
    enabled: true,
    lastRun: "2 hours ago",
    runs: 96,
  },
  {
    id: "ar3",
    name: "Daily sales summary",
    trigger: "Every day at 9:00 PM",
    condition: "Always",
    action: "Send sales and profit summary",
    enabled: true,
    lastRun: "Yesterday, 9:00 PM",
    runs: 64,
  },
  {
    id: "ar4",
    name: "Supplier payment reminder",
    trigger: "3 days before due date",
    condition: "Supplier balance > 0",
    action: "Notify owner about upcoming payment",
    enabled: false,
    lastRun: "3 days ago",
    runs: 21,
  },
  {
    id: "ar5",
    name: "Expense anomaly",
    trigger: "Expense recorded",
    condition: "Increase > 30% vs monthly average",
    action: "Flag unusual expense for review",
    enabled: true,
    lastRun: "Today, 11:04 AM",
    runs: 7,
  },
  {
    id: "ar6",
    name: "Weekly report",
    trigger: "Every Monday at 8:00 AM",
    condition: "Always",
    action: "Generate weekly business report",
    enabled: false,
    lastRun: "Last Monday",
    runs: 12,
  },
];

export type AutomationLog = {
  id: string;
  rule: string;
  status: "Success" | "Failed" | "Pending approval";
  detail: string;
  time: string;
};

export const automationLogs: AutomationLog[] = [
  {
    id: "al1",
    rule: "Expense anomaly",
    status: "Pending approval",
    detail: "Electricity expense is 42% above average",
    time: "Today, 11:04 AM",
  },
  {
    id: "al2",
    rule: "Low stock alert",
    status: "Success",
    detail: "Dettol Handwash reached reorder level",
    time: "Today, 10:12 AM",
  },
  {
    id: "al3",
    rule: "Overdue payment reminder",
    status: "Success",
    detail: "3 customers with dues older than 15 days",
    time: "Today, 10:00 AM",
  },
  {
    id: "al4",
    rule: "Daily sales summary",
    status: "Success",
    detail: "Summary generated for yesterday",
    time: "Yesterday, 9:00 PM",
  },
  {
    id: "al5",
    rule: "Supplier payment reminder",
    status: "Failed",
    detail: "Notification channel unavailable",
    time: "3 days ago",
  },
];

export const cashFlowForecast = [
  { period: "This week", inflow: 184400, outflow: 121000, net: 63400 },
  { period: "Next week", inflow: 172000, outflow: 98000, net: 74000 },
  { period: "Week 3", inflow: 196000, outflow: 132000, net: 64000 },
  { period: "Week 4", inflow: 210000, outflow: 118000, net: 92000 },
];

export const receivablesAging = [
  { bucket: "0–15 days", amount: 1240, count: 1 },
  { bucket: "16–30 days", amount: 3200, count: 1 },
  { bucket: "31–60 days", amount: 450, count: 1 },
  { bucket: "60+ days", amount: 0, count: 0 },
];

export const payablesAging = [
  { bucket: "0–15 days", amount: 12400, count: 1 },
  { bucket: "16–30 days", amount: 8600, count: 1 },
  { bucket: "31–60 days", amount: 4200, count: 1 },
  { bucket: "60+ days", amount: 0, count: 0 },
];

export const productProfitability = [
  { name: "Amul Milk 1L", revenue: 30488, cost: 27192, margin: 3296, marginPct: 10.8 },
  { name: "Fortune Oil 1L", revenue: 20590, cost: 18744, margin: 1846, marginPct: 9.0 },
  { name: "Coca-Cola 750ml", revenue: 11520, cost: 9792, margin: 1728, marginPct: 15.0 },
  { name: "Tata Salt 1kg", revenue: 9968, cost: 8544, margin: 1424, marginPct: 14.3 },
  { name: "Maggi Noodles", revenue: 3696, cost: 2904, margin: 792, marginPct: 21.4 },
];

export const categoryProfitability = [
  { name: "Grocery", revenue: 62000, margin: 12400, marginPct: 20.0 },
  { name: "Dairy", revenue: 41000, margin: 4100, marginPct: 10.0 },
  { name: "Snacks", revenue: 33000, margin: 8250, marginPct: 25.0 },
  { name: "Beverages", revenue: 26000, margin: 5200, marginPct: 20.0 },
  { name: "Personal Care", revenue: 14000, margin: 3920, marginPct: 28.0 },
];

export type AiAgent = {
  id: string;
  name: string;
  role: string;
  tone: "brand" | "teal" | "success" | "orange" | "purple";
  summary: string;
  suggestions: string[];
  reply: string;
};

export const aiAgents: AiAgent[] = [
  {
    id: "sales",
    name: "Sales Assistant",
    role: "Explains sales trends and daily performance.",
    tone: "brand",
    summary: "Sales are up 12.5% this week. Weekends drive the most revenue.",
    suggestions: [
      "How did sales perform this week?",
      "Which products sold the most?",
      "Summarise today's performance.",
    ],
    reply:
      "This week you made ₹1,84,400 in sales, up 12.5% from last week. Saturday was your strongest day at ₹38,600. Amul Milk and Tata Salt led volume.",
  },
  {
    id: "inventory",
    name: "Inventory Assistant",
    role: "Detects dead stock and suggests reorders.",
    tone: "teal",
    summary: "3 items are low, 1 is out of stock. 2 items are slow-moving.",
    suggestions: [
      "Which products need restocking?",
      "Show dead stock.",
      "Suggest reorder quantities.",
    ],
    reply:
      "Restock Maggi (8 left), Surf Excel (12 left) and Dettol Handwash (5 left). Suggested reorder: 40 units each. Parle-G is currently out of stock.",
  },
  {
    id: "finance",
    name: "Finance Assistant",
    role: "Summarises dues and forecasts cash-flow.",
    tone: "success",
    summary: "₹4,890 receivable, ₹25,200 payable. Cash-flow is positive.",
    suggestions: [
      "Who owes me money?",
      "Forecast next week's cash-flow.",
      "Explain my expense pattern.",
    ],
    reply:
      "You have ₹4,890 in customer dues and ₹25,200 in supplier payables. Next week's projected net cash-flow is +₹74,000, assuming current collection trends continue.",
  },
  {
    id: "customer",
    name: "Customer Assistant",
    role: "Suggests loyalty campaigns and communication drafts.",
    tone: "orange",
    summary: "18 customers are repeat buyers. 3 have pending dues.",
    suggestions: [
      "Suggest a loyalty campaign.",
      "Summarise customer activity.",
      "Draft a payment reminder.",
    ],
    reply:
      "I can draft a friendly payment reminder for the 3 customers with dues. For loyalty, consider a 'spend ₹500, get 50 points' weekend campaign to lift repeat purchases.",
  },
  {
    id: "operations",
    name: "Operations Assistant",
    role: "Prepares daily action lists and flags overdue tasks.",
    tone: "purple",
    summary: "4 pending tasks, 2 overdue purchase orders.",
    suggestions: [
      "What should I do today?",
      "Show overdue activities.",
      "Summarise pending tasks.",
    ],
    reply:
      "Today: follow up on 2 overdue purchase orders, approve the expense anomaly alert, and restock 3 low-stock products. You also have 1 invoice overdue for follow-up.",
  },
];

export type Workspace = {
  id: string;
  name: string;
  type: string;
  branch: string;
  products: number;
  customers: number;
  revenue: number;
  tint: string;
  active: boolean;
};

export const workspaces: Workspace[] = [
  {
    id: "w1",
    name: "Sharma General Store",
    type: "Kirana / General Retail",
    branch: "Main Branch — Kolkata",
    products: 1240,
    customers: 486,
    revenue: 184400,
    tint: "#FFF4B8",
    active: true,
  },
  {
    id: "w2",
    name: "Sharma Hardware",
    type: "Hardware & Electrical",
    branch: "Salt Lake — Kolkata",
    products: 860,
    customers: 210,
    revenue: 96200,
    tint: "#E8F4FF",
    active: false,
  },
  {
    id: "w3",
    name: "QuickFix Mobile Care",
    type: "Mobile Repair",
    branch: "Park Street — Kolkata",
    products: 140,
    customers: 132,
    revenue: 54800,
    tint: "#E5F7F0",
    active: false,
  },
];

export type OnlineOrder = {
  id: string;
  channel: "QR" | "WhatsApp" | "Catalogue" | "Pickup";
  customer: string;
  amount: number;
  status: "New" | "Packing" | "Ready" | "Delivered";
  time: string;
};

export const onlineOrders: OnlineOrder[] = [
  {
    id: "o1",
    channel: "WhatsApp",
    customer: "Rahul Sharma",
    amount: 860,
    status: "New",
    time: "2 min ago",
  },
  {
    id: "o2",
    channel: "QR",
    customer: "Priya Verma",
    amount: 340,
    status: "Packing",
    time: "18 min ago",
  },
  {
    id: "o3",
    channel: "Catalogue",
    customer: "Amit Patel",
    amount: 1240,
    status: "Ready",
    time: "40 min ago",
  },
  {
    id: "o4",
    channel: "Pickup",
    customer: "Sneha Iyer",
    amount: 450,
    status: "Delivered",
    time: "1 hour ago",
  },
];

export type Device = {
  id: string;
  name: string;
  category: string;
  status: "Connected" | "Available" | "Not supported";
  note: string;
};

export const devices: Device[] = [
  {
    id: "d1",
    name: "Bluetooth Thermal Printer",
    category: "Printer",
    status: "Connected",
    note: "58mm receipts · paired",
  },
  {
    id: "d2",
    name: "USB Barcode Scanner",
    category: "Scanner",
    status: "Connected",
    note: "Plug-and-play keyboard mode",
  },
  {
    id: "d3",
    name: "QR Code Scanner",
    category: "Scanner",
    status: "Available",
    note: "Camera-based scanning supported",
  },
  {
    id: "d4",
    name: "Cash Drawer",
    category: "Peripheral",
    status: "Available",
    note: "Requires printer RJ11 port",
  },
  {
    id: "d5",
    name: "Weighing Scale",
    category: "Scale",
    status: "Not supported",
    note: "Compatibility check pending",
  },
  {
    id: "d6",
    name: "PDF Invoice Export",
    category: "Software",
    status: "Connected",
    note: "Enabled for all invoices",
  },
];

export type Plugin = {
  id: string;
  name: string;
  description: string;
  emoji: string;
  enabled: boolean;
  ready: boolean;
};

export const plugins: Plugin[] = [
  { id: "pl1", name: "Kirana", description: "Grocery staples, loose items and fast billing.", emoji: "🛒", enabled: true, ready: true },
  { id: "pl2", name: "Hardware & Electrical", description: "Units, fittings and contractor pricing.", emoji: "🔧", enabled: false, ready: true },
  { id: "pl3", name: "Mobile Repair", description: "Job cards, repairs and service tracking.", emoji: "📱", enabled: false, ready: true },
  { id: "pl4", name: "Wholesale", description: "Bulk pricing, credit terms and ledgers.", emoji: "📦", enabled: false, ready: true },
  { id: "pl5", name: "Pharmacy", description: "Batch and expiry tracking (requires validation).", emoji: "💊", enabled: false, ready: false },
  { id: "pl6", name: "Clothing & Fashion", description: "Size, colour and variant matrix.", emoji: "👕", enabled: false, ready: true },
  { id: "pl7", name: "Electronics", description: "Serial numbers and warranty tracking.", emoji: "🔌", enabled: false, ready: true },
  { id: "pl8", name: "Restaurant & Cafe", description: "Tables, menu and kitchen orders.", emoji: "🍽️", enabled: false, ready: false },
];

export type Plan = {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  current?: boolean;
};

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "Start managing your shop at no cost.",
    features: ["1 business", "Up to 100 products", "Basic POS", "Local backup"],
  },
  {
    id: "starter",
    name: "Starter",
    price: "₹299",
    period: "per month",
    description: "For growing shops that need more control.",
    features: ["1 business", "Unlimited products", "Basic reports", "Cloud backup"],
  },
  {
    id: "pro",
    name: "Pro",
    price: "₹599",
    period: "per month",
    description: "Advanced insights and automation.",
    features: [
      "3 businesses",
      "Advanced reports",
      "Automation engine",
      "AI usage allowance",
      "Multi-device sync",
    ],
    highlighted: true,
    current: true,
  },
  {
    id: "business",
    name: "Business",
    price: "₹1,199",
    period: "per month",
    description: "For multi-branch operations and teams.",
    features: [
      "Unlimited businesses",
      "Advanced staff controls",
      "Supplier tools",
      "Priority support",
      "Full AI allowance",
    ],
  },
];

export type OnboardingStep = {
  id: string;
  title: string;
  description: string;
};

export const onboardingSteps: OnboardingStep[] = [
  { id: "language", title: "Choose language", description: "Pick the language you're most comfortable with." },
  { id: "business", title: "Business profile", description: "Tell us your business name and details." },
  { id: "type", title: "Business type", description: "Select the type of shop you run." },
  { id: "shop", title: "Shop details", description: "Add your shop address and contact." },
  { id: "products", title: "First products", description: "Add a few products or import from a sheet." },
  { id: "tax", title: "Units & tax", description: "Configure units and tax preferences." },
  { id: "customers", title: "Add customers", description: "Bring in your regular customers." },
  { id: "backup", title: "Backup preferences", description: "Choose how your data is backed up." },
  { id: "sale", title: "Guided sample sale", description: "Try a sample sale to learn the flow." },
];

export const adminTickets = [
  { id: "t1", subject: "Invoice PDF not downloading", user: "Sharma General Store", priority: "High", status: "Open" },
  { id: "t2", subject: "Need help importing products", user: "QuickFix Mobile Care", priority: "Medium", status: "In progress" },
  { id: "t3", subject: "Subscription renewal question", user: "Sharma Hardware", priority: "Low", status: "Resolved" },
];

export const systemHealth = [
  { name: "API", status: "Operational", latency: "120 ms" },
  { name: "Database", status: "Operational", latency: "24 ms" },
  { name: "Sync service", status: "Degraded", latency: "480 ms" },
  { name: "AI service", status: "Operational", latency: "310 ms" },
];

export const syncQueue = [
  { id: "sq1", operation: "Create sale #4821", status: "Pending", attempts: 0, time: "Just now" },
  { id: "sq2", operation: "Update product stock", status: "Synced", attempts: 1, time: "1 min ago" },
  { id: "sq3", operation: "Add customer payment", status: "Retrying", attempts: 3, time: "4 min ago" },
  { id: "sq4", operation: "Create purchase order", status: "Synced", attempts: 1, time: "10 min ago" },
];
