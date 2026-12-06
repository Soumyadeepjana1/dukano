# DUKANO

### Business Super OS for Indian Small Businesses

**Your Business, Smarter Every Day.**

DUKANO is a modern, web-first Business Super OS designed for small businesses in India. It brings sales, inventory, finance, customers, suppliers, automation, AI assistants and multi-business operations into one beautiful, offline-aware workspace.

> **Status:** Frontend foundation complete. All data is clearly labelled sample data. Backend, database and native Android work are pending (see [Development Ownership](#development-ownership)).

---

## Highlights

- **Signature Blinkit-inspired UI** — yellow highlights, teal interactions, white rounded cards, bold typography, smooth transitions and dark mode.
- **Business Command Centre** — daily, weekly and monthly control tower with performance, cash position, stock health and AI recommendations.
- **Advanced modules** — automation engine, AI agents, financial intelligence, omnichannel commerce, workspaces, devices, plugins, offline reliability, privacy, plans, onboarding and admin.
- **Global command bar** — press `Ctrl/⌘ + K` to search across products, customers, suppliers, invoices, expenses and pages.
- **Fully responsive** — desktop, tablet and mobile with a collapsible sidebar and mobile drawer.

---

## Modules

### Core operations
- **Dashboard** — sales, profit, expenses, stock value and charts.
- **Products & Inventory** — catalog, categories, pricing, SKUs, stock movements, low-stock alerts and reorders.
- **Sales & POS** — cart, discounts, taxes, payments and receipt flow.
- **Customers** — profiles, purchase history, dues, loyalty points and segmentation.
- **Invoices** — sales invoices, returns and refunds.
- **Purchases & Suppliers** — purchase records, supplier profiles, balances and payments.
- **Expenses & Ledger** — categorised expenses plus customer and supplier ledgers.
- **Staff Management** — accounts, roles, permissions and activity.
- **Settings** — business profile, taxes, language, security and preferences.

### Advanced super-OS modules
- **Command Centre** — central control dashboard with period switching.
- **Automation** — IF→THEN rule builder, triggers, actions, run history, failure logs and approval for sensitive actions.
- **Finance Intelligence** — cash-flow forecast, receivables/payables ageing, P&L, margin and profitability (actuals vs estimates clearly separated).
- **AI Agents** — Sales, Inventory, Finance, Customer and Operations assistants. AI never executes sensitive actions without authorization.
- **Omnichannel Commerce** — QR, WhatsApp, catalogue and pickup orders in one kanban flow with inventory-consistency safeguards.
- **Workspaces** — secure multi-business management with isolated records.
- **Devices** — Bluetooth printers, scanners, cash drawers, scales and PDF export with compatibility checks.
- **Industry Plugins** — enable Kirana, Hardware, Mobile Repair, Wholesale, Pharmacy-ready, Clothing, Electronics, Restaurant, Beauty and General Retail modules.
- **Offline Reliability** — local-first queue, retry with backoff, conflict detection, backup verification and storage monitoring.
- **Privacy & Data Control** — data export, backup controls, device sessions, AI sharing preferences, retention and account deletion.
- **Plans & Billing** — Free, Starter, Pro and Business tiers with configurable entitlements. Users are never locked out of their own data.
- **Onboarding** — 9-step guided setup wizard for non-technical shop owners.
- **Admin & Support** — system health, feature flags, tickets, app versions and operational audit logs (no private business data exposed).

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | Frontend framework |
| TypeScript | Type-safe development |
| Tailwind CSS | Styling and design tokens |
| Radix UI (shadcn-style) | Accessible UI primitives |
| Recharts | Charts and visualisations |
| next-themes | Light / dark theme |
| Lucide React | Icons |
| Supabase + PostgreSQL | Planned backend and database |
| Vercel | Planned deployment |

---

## Design System

| Token | Value |
|---|---|
| Brand yellow | `#F9C80E` |
| Brand light | `#FFF4B8` |
| Brand dark | `#E6B800` |
| Teal | `#16A6A1` |
| Ink | `#202124` |
| Canvas | `#F7F8FA` |
| Line | `#ECEDEF` |

- Radii: `sm` 12px · `md` 16px · `lg` 20px
- Shadow: `shadow-card`
- Animations: `fade-up`, `fade-in`, `scale-in`, `slide-in-right`, `float`, `shimmer`

---

## Getting Started

```bash
# install dependencies
npm install

# start the development server
npm run dev

# production build
npm run build

# start the production server
npm run start
```

The dev server runs on **http://localhost:3000** by default. To use a custom port:

```bash
npx next dev -p 8787
```

---

## Project Structure

```text
src/
├── app/
│   ├── (dashboard)/        # All dashboard routes
│   │   ├── dashboard/      # Overview
│   │   ├── command-centre/ # Control tower
│   │   ├── automation/     # Rules engine
│   │   ├── finance/        # Financial intelligence
│   │   ├── ai-agents/      # AI assistants
│   │   ├── commerce/       # Omnichannel
│   │   ├── workspaces/     # Multi-business
│   │   ├── devices/        # Hardware integrations
│   │   ├── plugins/        # Industry modules
│   │   ├── offline/        # Reliability engine
│   │   ├── privacy/        # Data control
│   │   ├── plans/          # Subscriptions
│   │   ├── onboarding/     # Setup wizard
│   │   ├── admin/          # Admin & support
│   │   └── ...             # Core modules
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── layout/             # AppShell, Sidebar, Header, CommandBar
│   ├── modules/            # Feature views
│   ├── shared/             # Reusable components
│   ├── ui/                 # UI primitives
│   └── dashboard/          # Dashboard widgets
├── config/                 # Navigation and site config
└── lib/                    # Mock data and utilities
```

---

## Development Ownership

| Developer | Branch | Responsibility |
|---|---|---|
| **Dev 1** | `A1` | Frontend: UI, design system, components, pages, animations, responsive behaviour |
| **Dev 2** | `S1` | Backend + remaining tasks: database schema, API, authentication, offline sync, AI service, tests, Android app |

### Remaining (Dev 2) work
- Database schema and multi-tenant row-level security.
- Authentication, roles and permission enforcement.
- REST/GraphQL API (versioned) for web, Android, supplier and customer portals.
- Offline-first sync engine with idempotency and conflict resolution.
- Automation engine execution and AI service integration.
- Financial calculation validation and tax-ready exports.
- Unit, integration and UI tests; performance and low-memory device testing.
- Native Android app (stable MVP first).

---

## Notes & Guardrails

- All figures are **sample data** for design and demonstration.
- Financial estimates are clearly separated from actual accounting figures. DUKANO does **not** claim certified accounting or tax filing.
- AI never independently executes financial transactions, deletes records or sends customer communications without authorization.
- Regulated modules (e.g. pharmacy) remain disabled until validated against applicable law.
- Online stock is never exposed as available without the latest synchronised stock state.
- Users always retain access to their own business data, even if a subscription expires.

---

**DUKANO — Your Business, Smarter Every Day.**
