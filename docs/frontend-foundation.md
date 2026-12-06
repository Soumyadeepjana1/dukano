# DUKANO — Frontend Foundation

This document describes the shared frontend foundation that Developer 2 (branch `S1`)
can build module screens on top of. The foundation is intentionally stable: build
module UI by composing these pieces rather than editing them.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Next.js 15 (App Router) | Frontend framework |
| TypeScript | Programming language |
| Tailwind CSS | Styling and design tokens |
| Radix UI primitives | Accessible component primitives (shadcn/ui style) |
| Lucide React | Icons |
| Recharts | Dashboard charts |
| next-themes | Light / dark theme |

## Project Structure

```text
src/
├── app/
│   ├── (dashboard)/
│   │   ├── layout.tsx        # App shell (sidebar + header)
│   │   ├── dashboard/
│   │   ├── products/
│   │   ├── sales/
│   │   ├── inventory/
│   │   ├── customers/
│   │   ├── purchases/
│   │   ├── suppliers/
│   │   ├── expenses/
│   │   ├── invoices/
│   │   ├── ledger/
│   │   ├── analytics/
│   │   ├── ai/
│   │   ├── staff/
│   │   └── settings/
│   ├── layout.tsx            # Root layout + theme provider
│   ├── page.tsx              # Redirects to /dashboard
│   └── globals.css           # Theme tokens
├── components/
│   ├── ui/                   # shadcn-style primitives
│   ├── layout/               # Sidebar, Header, AppShell, menus
│   ├── shared/               # Reusable app components
│   └── dashboard/            # Dashboard-specific charts
├── config/
│   ├── navigation.ts         # Navigation groups and items
│   └── site.ts               # Brand / business / user config
├── hooks/                    # Custom hooks (empty, for future use)
├── lib/
│   ├── data.ts               # Mock data (development only)
│   └── utils.ts              # cn(), formatters
└── types/                    # Shared types (for future use)
```

## Routes

All routes render inside the shared application shell.

| Route | Status |
| --- | --- |
| `/` | Redirects to `/dashboard` |
| `/dashboard` | Built — metrics, charts, transactions, low stock |
| `/products` | Built — search, category filters, grid/list, add/edit/delete |
| `/sales` | Built — POS terminal with cart, discount, tax, checkout |
| `/inventory` | Built — stock overview, movements, reorder suggestions |
| `/customers` | Built — profiles, dues, collection, add customer |
| `/purchases` | Built — purchase orders and stats |
| `/suppliers` | Built — supplier cards and balances |
| `/expenses` | Built — expense list and category breakdown |
| `/invoices` | Built — invoice list, filters and status |
| `/ledger` | Built — customer and supplier ledgers |
| `/analytics` | Built — sales/profit trend, top products, category split |
| `/ai` | Built — interactive chat UI with suggested questions |
| `/staff` | Built — team cards and role permissions |
| `/settings` | Built — business, preferences, notifications, security |

## Layout Components (`components/layout`)

### `AppShell`

Wraps every `(dashboard)` page. Manages sidebar collapse and the mobile drawer.

```tsx
<AppShell>{children}</AppShell>
```

### `Sidebar`

Props:

```ts
type SidebarProps = {
  collapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onToggleCollapse: () => void;
};
```

### `Header`

Props:

```ts
type HeaderProps = {
  onOpenMobile: () => void;
  onToggleCollapse: () => void;
};
```

### `ThemeToggle`, `UserMenu`, `NotificationMenu`

No props. Drop-in header controls.

## Shared Components (`components/shared`)

### `PageContainer`

Consistent page padding and max width.

```ts
{ className?: string; children: React.ReactNode }
```

### `PageHeader`

```ts
type PageHeaderProps = {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  breadcrumb?: React.ReactNode;
  className?: string;
};
```

### `StatCard`

```ts
type StatCardProps = {
  title: string;
  value: string;
  hint?: string;
  change?: number;
  icon: LucideIcon;
  tone?: "brand" | "teal" | "success" | "orange" | "danger" | "purple";
  className?: string;
};
```

### `DataTable<T>`

Typed, generic table. Pass a `render` function per column.

```ts
type DataTableColumn<T> = {
  key: string;
  header: React.ReactNode;
  render?: (row: T) => React.ReactNode;
  className?: string;
  align?: "left" | "center" | "right";
};

type DataTableProps<T> = {
  columns: DataTableColumn<T>[];
  data: T[];
  getRowKey: (row: T) => string;
  emptyState?: React.ReactNode;
  className?: string;
};
```

### `SearchInput`

```ts
type SearchInputProps = {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  inputClassName?: string;
  "aria-label"?: string;
};
```

### `EmptyState`

```ts
type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
};
```

### `LoadingState`

```ts
{ rows?: number; className?: string }
```

### `ConfirmationDialog`

```ts
type ConfirmationDialogProps = {
  trigger: React.ReactNode;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm?: () => void;
};
```

### `FormField`

```ts
type FormFieldProps = {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
};
```

### `ModulePlaceholder`

Used by placeholder routes. Props: `title`, `description`, `icon`, `features`, `status?`.

## UI Primitives (`components/ui`)

`Button`, `Card` (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`,
`CardFooter`), `Badge` (with `statusVariant` helper), `Input`, `Label`, `Skeleton`,
`Table` family, `Dialog` family, `DropdownMenu` family, `Switch`, `Avatar` family,
`Separator`, `Tooltip` family.

## Module Screens (`components/modules`)

The full frontend is implemented with Blinkit-style UI. Interactive module
components:

| Component | Route | Notes |
| --- | --- | --- |
| `ProductsCatalog` | `/products` | Search, category chips, grid/list toggle, add/edit/delete dialogs |
| `PosTerminal` | `/sales` | Product grid, cart, quantity, discount, tax, payment, receipt |
| `CustomersView` | `/customers` | Search, filters, add customer, collect payment |
| `InventoryView` | `/inventory` | Tabs for overview, movements and reorder |
| `InvoicesView` | `/invoices` | Status filters and search |
| `AnalyticsView` | `/analytics` | Recharts sales/profit and top-product charts |
| `AiChat` | `/ai` | Rule-based chat demo with suggested questions |
| `SettingsView` | `/settings` | Tabbed forms and switches |

Static server-rendered modules: `/purchases`, `/suppliers`, `/expenses`,
`/ledger`, `/staff`. All data is mock data in `src/lib/data.ts` and is clearly
labelled as sample data.

## Design Tokens

Defined in `tailwind.config.ts` and `src/app/globals.css`.

- Colors: `brand` (`#F9C80E`), `brand-light`, `brand-dark`, `ink`, `ink-soft`,
  `canvas`, `surface`, `line`, `teal`, `success`, `orange`, `danger`.
- Radii: `rounded-sm` 12px, `rounded-md` 16px, `rounded-lg` 20px, `rounded-xl` 22px.
- Shadows: `shadow-card`, `shadow-float`.
- Animation: `animate-fade-up`.

Prefer these tokens over hard-coded colors and pixel values.

## Instructions for Developer 2

1. Create module pages under `src/app/(dashboard)/<module>/page.tsx`.
2. Compose the shared components (`PageContainer`, `PageHeader`, `StatCard`,
   `DataTable`, `SearchInput`, `EmptyState`, `ConfirmationDialog`, `FormField`)
   instead of duplicating layout or styling.
3. Use `src/components/ui/*` primitives for buttons, inputs, cards, dialogs, menus,
   tables, badges and skeletons.
4. Do not edit shared components in `components/layout` or `components/shared`
   without coordinating with the foundation owner.
5. Add navigation entries in `src/config/navigation.ts` only when a route is ready.
6. Keep mock data in `src/lib/data.ts`; label any mock-driven UI as sample data.
7. Use the design tokens (colors, radii, shadows) — avoid hard-coded values.
8. Ensure every screen is responsive and works in both light and dark themes.

## Commands

```bash
npm install       # install dependencies
npm run dev       # start development server
npm run build     # production build
npm run start     # run production build
```
