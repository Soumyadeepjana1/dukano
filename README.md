# DUKANO

### Smart Retail Management Platform

**Your Business, Smarter Every Day.**

DUKANO is a modern, web-first retail management platform designed for small businesses. It helps shop owners manage sales, products, inventory, customers, expenses and business operations from one place.

## Features

- **Dashboard** — Sales, profit, expenses, stock value and business insights.
- **Products** — Manage products, categories, pricing, SKUs and barcodes.
- **Sales & POS** — Billing, cart management, discounts, taxes and payments.
- **Customers** — Customer profiles, purchase history, outstanding dues and loyalty points.
- **Inventory** — Stock tracking, low-stock alerts, stock movements and reorder management.
- **Purchases** — Purchase records, suppliers and supplier payments.
- **Expenses** — Track business expenses and financial records.
- **Invoices & Returns** — Generate invoices, manage returns and track refunds.
- **Ledger** — Customer dues, supplier dues and payment history.
- **Analytics** — Sales reports, profit analysis and product performance.
- **DUKANO AI** — AI-powered business insights and recommendations.
- **Staff Management** — Employee accounts, roles and permissions.
- **Multi-Shop Management** — Manage multiple shops and branches.
- **Settings** — Business profile, taxes, language, security and preferences.

## Design

- Vibrant yellow-dominant visual identity.
- Clean interfaces with rounded cards.
- Modern typography and intuitive navigation.
- Light and dark themes.
- Responsive layouts for desktop, tablet and mobile.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend |
| TypeScript | Programming language |
| Tailwind CSS | Styling |
| shadcn/ui | UI components |
| Supabase | Backend |
| PostgreSQL | Database |
| Supabase Auth | Authentication |
| Vercel | Deployment |

*Final technology choices are subject to architecture decisions.*

## Platform

- Desktop browsers
- Mobile browsers
- Tablets
- Future PWA and Android support

## Development

Development is divided between two branches:

| Branch | Responsibility |
|---|---|
| `A1` | Core platform and business operations |
| `S1` | Business management, intelligence and additional modules |

## Project Status

**In Development**

Currently in the planning and architecture stage. Branch `A1` contains the frontend foundation: Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui, light/dark themes, responsive app shell, reusable components, and placeholder routes for all planned modules.

---

## Frontend Foundation (branch `A1`)

### Project structure

```text
src/
├── app/
│   ├── (dashboard)/            route group — shared app shell
│   │   ├── layout.tsx          AppShell wrapper (sidebar + header + main)
│   │   ├── dashboard/          real dashboard page with mock data
│   │   └── …/                  placeholder pages: products, sales, inventory,
│   │                           customers, purchases, suppliers, expenses,
│   │                           invoices, ledger, analytics, ai, staff, settings
│   ├── layout.tsx              root layout (fonts + theme provider)
│   ├── page.tsx                redirects / → /dashboard
│   └── globals.css             design tokens (light + dark), Tailwind entry
├── components/
│   ├── ui/                     shadcn/ui primitives (do not edit)
│   ├── layout/                 app-shell, sidebar, header
│   ├── shared/                 reusable, module-agnostic components
│   └── dashboard/              dashboard-only components
├── config/
│   └── navigation.ts           single source of truth for nav + page titles
├── hooks/                      (shared hooks)
├── lib/
│   ├── data.ts                 mock/sample data
│   └── utils.ts                cn() helper
├── providers/
│   └── theme-provider.tsx      next-themes wrapper
└── types/
    └── index.ts                shared domain types
```

### Startup

```bash
npm install
npm run dev      # development server
npm run build    # production build + type check
npm run start    # serve production build
npm run lint     # eslint
```

### Design tokens

Brand colors live as CSS variables in `src/app/globals.css` (`:root` = light, `.dark` = dark). Primary yellow `#F9C80E`, dark charcoal text `#202124`, warm-grey surfaces. Radius and spacing follow the shadcn/ui scale. Component classes (`bg-primary`, `text-muted-foreground`, …) resolve to these tokens, so theming is token-only.

### Reusable components

Shared, module-agnostic components live in `components/shared/`; documented in File doc comments:

| Component | Props (highlighted) | Notes |
|---|---|---|
| `PageContainer` | `wide?` | Page padding + max-width content wrapper |
| `PageHeader` | `title`, `description?`, `actions?` | Title block w/ right-aligned actions |
| `StatCard` | `label`, `value`, `change?`, `trend?`, `icon` | Metric card with trend chip |
| `DataTable<T>` | `data`, `columns`, `rowKey`, `loading?`, `emptyMessage?` | Typed table; loading skeletons + empty state |
| `SearchInput` | `searchLabel?` + Input props | Debounced search field |
| `ThemeToggle` | `className?` | next-themes light/dark toggle |
| `UserMenu` | — | Profile dropdown (mock user) |
| `NotificationMenu` | — | Notifications dropdown (mock data) |
| `EmptyState` | `title`, `description?`, `icon?`, `action?` | Zero-data state |
| `LoadingState` | `label?` | Full-area spinner |
| `ConfirmationDialog` | `open`, `onOpenChange`, `title`, `description?`, `confirmLabel?`, `onConfirm` | Confirm-actions dialog |
| `FormField` | `label`, `hint?`, `error?`, `required?` + Input props | Labeled input w/ validation message |

Component props are extended via `React.ComponentProps` inheritance where practical; hover a component in your editor to see the full typed surface.

### Routes

`/` redirects to `/dashboard`. All planned modules exist as placeholder pages under the shared shell: `/dashboard`, `/products`, `/sales`, `/inventory`, `/customers`, `/purchases`, `/suppliers`, `/expenses`, `/invoices`, `/ledger`, `/analytics`, `/ai`, `/staff`, `/settings`.

### For Developer 2

- Put new module pages under `src/app/(dashboard)/<module>/page.tsx` and set `metadata.title`.
- Reuse shared layout via `PageContainer`, `PageHeader`, and shared components — do not fork them.
- Keep module-specific work out of `components/shared/` and `config/navigation.ts`; extend nav here only for new standalone routes.
- All dashboard mock data is fictional and lives in `src/lib/data.ts` — swap for real data when the backend lands.
- No business logic, auth, or API calls exist yet by design.

---

**DUKANO — Your Business, Smarter Every Day.**
