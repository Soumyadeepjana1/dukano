# DUKANO

DUKANO is a premium, offline-first Android application for small Indian shop owners — built with **Kotlin**, **Jetpack Compose**, and **Material 3**.

Inspired by the energy of leading Indian quick-commerce apps, DUKANO pairs a vibrant yellow-dominant visual identity with a clean, fast, and practical business tool for day-to-day shop management: sales, products, customers, inventory, AI insights, and more.

> DUKANO is an original brand. All logos, illustrations, iconography, and layouts are original DUKANO assets — not copies of any other product.

---

## Highlights

- **Vibrant yellow-dominant identity** with white surfaces and dark charcoal typography
- **Premium quick-commerce home dashboard** with business metrics, quick actions, and AI insights
- **Complete design system** built from reusable Jetpack Compose components
- **Offline-first architecture** so the shop keeps running without a connection
- **Light and dark themes** designed independently for brand consistency and contrast
- **Responsive layouts** for small phones, standard phones, large phones, and tablets
- **Lightweight micro-interactions** tuned for budget Android devices

---

## Tech Stack

| Area | Technology |
| --- | --- |
| Language | Kotlin |
| UI | Jetpack Compose |
| Design | Material 3 |
| Platform | Android (native) |

---

## Feature Areas

### Home Dashboard
Yellow header with brand, shop name, branch/location selector, notifications, profile, and online status. Large rounded search, greeting, colourful business metric cards, quick action tiles, promotional banner, and business insights.

### Products
Grid and list layouts with search, category chips, rounded product cards, stock status badges, quick edit, and an add-product floating action button.

### Sales / POS
Fast retail billing with barcode search, product selection grid, cart panel, quantity controls, discounts, tax summary, payment method selector, and a large yellow checkout button.

### Customers
Attractive customer cards with outstanding amounts, total purchases, last transaction, loyalty points, and clear paid/pending indicators.

### Inventory
Colourful stock-management overview: total products, low stock, out of stock, expiring soon, stock value, filters, movement history, and reorder recommendations.

### AI Assistant
Friendly DUKANO AI chat experience with suggested questions, voice input, business insight cards, and clear source/estimate labels.

### More
Colourful icon-grid navigation across Business, Intelligence, Management, and Settings.

---

## Design System

### Colour Palette

| Token | Value |
| --- | --- |
| Primary Yellow | `#F9C80E` |
| Light Yellow | `#FFF4B8` |
| Dark Yellow | `#E6B800` |
| Primary Text | `#202124` |
| Secondary Text | `#777E87` |
| Background | `#F7F8FA` |
| Surface | `#FFFFFF` |
| Teal | `#16A6A1` |
| Green | `#168A55` |
| Orange | `#F2994A` |
| Red | `#D94B4B` |
| Border | `#ECEDEF` |

### Spacing

`4dp` micro · `8dp` standard · `12dp` compact cards · `16dp` screen padding · `20dp` section separation · `24dp` major separation

### Radii

Small `12dp` · Standard `16dp` · Large `20dp` · Promotional banners `22dp`

### Core Components

`DukanoTopBar`, `DukanoSearchBar`, `DukanoMetricCard`, `DukanoActionTile`, `DukanoProductCard`, `DukanoCustomerCard`, `DukanoCategoryChip`, `DukanoBanner`, `DukanoBottomNavigation`, `DukanoFloatingActionButton`, `DukanoStatusBadge`, `DukanoEmptyState`, `DukanoLoadingSkeleton`, `DukanoSectionHeader`, `DukanoTransactionCard`, `DukanoChartCard`.

### Navigation

`Home | Products | Sales | Customers | More`

Yellow selected indicator, clean inactive icons, smooth selection animation, persistent state, and correct Android back navigation.

---

## Getting Started

> The Android module/source is being scaffolded. Once the Gradle project is in place, build and run on a device or emulator:

```bash
# Build the debug APK
./gradlew assembleDebug

# Install on a connected device
./gradlew installDebug
```

Recommended: Android Studio (latest stable), an Android device or emulator on API 24+, and a JDK compatible with your Gradle version.

---

## Design Implementation Rules

1. Establish the complete design system first.
2. Build the theme and reusable components.
3. Implement the Home screen.
4. Implement all other screens consistently.
5. Use real navigation.
6. Connect screens to actual application state.
7. Avoid decorative, non-functional buttons.
8. Use sample data only for development previews.
9. Preserve the offline-first architecture.
10. Test every screen on a physical Android device.

**First milestone:** Redesign the Home Dashboard and global design system, then proceed to the remaining screens once Home is running correctly.

---

## Developer Task Split

The remaining work is split into two parallel tracks. **Dev 1 owns the foundation + Home**, and **Dev 2 owns the remaining feature screens**. Dev 2 consumes the component library that Dev 1 builds, so the shared contract below is agreed before either developer starts.

### Current status

| Area | Owner | State |
| --- | --- | --- |
| Data models (`data/HomeModels.kt`) | — | Done |
| Repository + sample data | — | Done |
| Theme, colour, type, shape, spacing (`ui/theme/`) | — | Done |
| `MainActivity`, navigation host | Dev 1 | To do |
| Reusable component library (`ui/components/`) | Dev 1 | To do |
| Home Dashboard | Dev 1 | To do |
| Bottom navigation shell | Dev 1 | To do |
| Products, Sales/POS, Customers, Inventory, AI, More | Dev 2 | To do |

### Ownership & branches

| | Dev 1 | Dev 2 |
| --- | --- | --- |
| Branch | `feat/foundation-home` | `feat/feature-screens` |
| Primary focus | App shell, design system, Home | All remaining screens |
| Packages owned | `ui/navigation/`, `ui/components/`, `ui/home/`, `MainActivity.kt` | `ui/products/`, `ui/sales/`, `ui/customers/`, `ui/inventory/`, `ui/ai/`, `ui/more/` |
| Shared (read-only for Dev 2) | `ui/theme/`, `data/` | `ui/theme/`, `data/` |

### Dev 1 — Foundation, Design System & Home

**Goal:** A running app with the complete reusable component library and a polished, fully working Home Dashboard behind a real bottom-navigation shell.

- [ ] Create `MainActivity.kt` that applies `DukanoTheme` and hosts the app scaffold.
- [ ] Build `ui/navigation/DukanoDestinations.kt` (Home, Products, Sales, Customers, More) and `DukanoNavHost.kt`.
- [ ] Build the `DukanoBottomNavigation` shell with a yellow selected indicator, smooth selection animation, persistent state, and correct Android back handling.
- [ ] Implement every reusable component in `ui/components/`:
  - [ ] `DukanoTopBar`, `DukanoSectionHeader`, `DukanoSearchBar`
  - [ ] `DukanoMetricCard`, `DukanoActionTile`, `DukanoBanner`
  - [ ] `DukanoProductCard`, `DukanoCustomerCard`, `DukanoCategoryChip`
  - [ ] `DukanoTransactionCard`, `DukanoChartCard`, `DukanoStatusBadge`
  - [ ] `DukanoFloatingActionButton`, `DukanoEmptyState`, `DukanoLoadingSkeleton`
- [ ] Build the Home Dashboard using `HomeRepository` + `HomeViewModel`:
  - [ ] Yellow header, logo/brand, shop name, branch selector, notifications, profile, online status
  - [ ] Large rounded search bar with voice + filter actions
  - [ ] Greeting + business summary + date
  - [ ] Colourful metric cards (sales, profit, expenses, dues, stock value)
  - [ ] Quick action tiles
  - [ ] Promotional banner with original vector artwork
  - [ ] Business insights (best sellers, low stock, upcoming payments, recent transactions, AI alerts)
- [ ] Apply responsive layout (small/standard/large phones, tablets) and verify light + dark themes.
- [ ] Add loading skeleton + empty states wired to async repository loading.

**Deliverable:** `./gradlew assembleDebug` succeeds; Home runs with real navigation and no decorative, non-functional buttons.

### Dev 2 — Feature Screens

**Goal:** Deliver all remaining screens using Dev 1's components and the existing data layer, with consistent styling and real interactions.

- [ ] **Products** (`ui/products/`): grid + list toggle, search, category chips, product cards with stock badges, quick edit, add-product FAB.
- [ ] **Sales / POS** (`ui/sales/`): search/barcode, category selector, product grid, cart panel, quantity controls, discount, tax summary, payment method, large yellow checkout.
- [ ] **Customers** (`ui/customers/`): search, add customer, cards with outstanding amount, total purchases, last transaction, loyalty points, paid/pending indicators.
- [ ] **Inventory** (`ui/inventory/`): stock overview cards, category filters, product search, stock movement history, reorder recommendations.
- [ ] **AI Assistant** (`ui/ai/`): branded header, DUKANO AI identity, chat UI, suggested questions, voice input, insight cards, source/estimate labels.
- [ ] **More** (`ui/more/`): icon-grid sections for Business, Intelligence, Management, Settings.
- [ ] Add a `ViewModel` per screen, backed by `HomeRepository` (or new repository interfaces in `data/`) — no hard-coded UI state.
- [ ] Register each screen in the navigation graph (coordinate route names with Dev 1).
- [ ] Add relevant sample data in `data/` only for development previews.

**Deliverable:** Every screen is reachable via navigation, renders consistently in light + dark themes, and runs on a physical device.

### Shared contract (agree before coding)

- **Component API first:** Dev 1 publishes component signatures (parameters, tones, callbacks) on day 1 so Dev 2 can build screens against them in parallel.
- **Navigation routes:** agreed up front in `DukanoDestinations.kt` — Dev 2 adds screen composables but Dev 1 owns the nav graph wiring.
- **Design tokens only:** both developers use `DukanoSpacing`, `DukanoRadius`, `DukanoTheme.colors`, and `MaterialTheme.typography` — no hard-coded colours or dp values.
- **Data layer is read-only for UI:** screens read via repository/ViewModel; no direct mutation of sample data files from UI code.
- **Merge order:** Dev 1 lands foundation + Home first; Dev 2 rebases onto it before opening its PR.

### Definition of done (both tracks)

- [ ] `./gradlew assembleDebug` builds cleanly.
- [ ] Light and dark themes verified.
- [ ] Layouts tested on small phone, standard phone, and tablet without horizontal overflow.
- [ ] Navigation and Android back behaviour correct.
- [ ] No placeholder/decorative buttons; every control is wired or intentionally disabled.
- [ ] Offline-first behaviour preserved.

---

## Project Prompt

The following is the full specification that drives the DUKANO redesign.

```markdown
# DUKANO — BLINKIT-INSPIRED PREMIUM UI REDESIGN
## Complete Android UI/UX Design System

Act as a world-class UI/UX designer and senior Android Jetpack Compose developer.

Redesign the entire DUKANO Android application with a highly polished, vibrant, yellow-dominant quick-commerce visual language inspired by Blinkit's modern user experience.

The application must look like a premium Indian consumer technology product.

IMPORTANT:
- Android native application only.
- Kotlin + Jetpack Compose + Material 3.
- Apply the design consistently across EVERY screen.
- Do not create a generic banking, accounting or ERP dashboard.
- Create a distinctive original DUKANO brand.
- Do not reuse Blinkit logos, exact assets, proprietary illustrations or pixel-identical layouts.

# 1. GLOBAL VISUAL IDENTITY

Brand: DUKANO

Primary design direction:
- Vibrant yellow-dominant interface
- Clean white surfaces
- Dark charcoal typography
- Colourful visual elements
- Rounded cards
- Bold headings
- Large attractive icons
- High visual contrast
- Minimal clutter
- Modern Indian startup aesthetic

Colour system:

Primary Yellow: #F9C80E
Light Yellow: #FFF4B8
Dark Yellow: #E6B800
Primary Text: #202124
Secondary Text: #777E87
Background: #F7F8FA
Surface: #FFFFFF
Teal: #16A6A1
Green: #168A55
Orange: #F2994A
Red: #D94B4B
Border: #ECEDEF

Use yellow as the dominant brand colour, not merely as a small accent.

# 2. HOME SCREEN — PREMIUM QUICK-COMMERCE STYLE

Design a beautiful, visually rich home screen.

TOP HEADER:
- Yellow background section
- DUKANO logo and brand name
- Shop name
- Location or branch selector
- Notification icon
- Profile icon
- Online/offline status

SEARCH SECTION:
- Large rounded white search bar
- Search icon
- Search products, customers, invoices and suppliers
- Voice search icon
- Filter action

WELCOME SECTION:
- Bold greeting
- Shop name
- Short business summary
- Current date

BUSINESS OVERVIEW:
Create visually attractive colourful metric cards.

Cards:
- Today's Sales
- Gross Profit
- Expenses
- Customer Dues
- Total Stock Value

Use large numbers, small labels, subtle icons and clear colour coding.

QUICK ACTIONS:
Create colourful icon tiles:

- New Sale
- Add Product
- Purchase
- Customers
- Collect Payment
- Add Expense
- Scan Barcode
- Voice Entry

PROMOTIONAL BANNER:
Create a large yellow or teal feature banner.

Example:
"Your Business, Smarter Every Day"

Subtitle:
"Discover insights and manage your shop with DUKANO AI."

Include an original illustration or simple vector artwork.

BUSINESS INSIGHTS:
- Best-selling products
- Low-stock products
- Upcoming payments
- Recent transactions
- AI suggestions

# 3. PRODUCT SCREEN

Use a modern product-shopping interface.

- Yellow top header
- Large search bar
- Category icon row
- Product grid
- Rounded white product cards
- Product thumbnail
- Product name
- SKU
- Selling price
- Available stock
- Stock status badge
- Quick edit action
- Add product floating button

Support both grid and list layouts.

# 4. SALES AND POS SCREEN

Design a modern, fast retail billing experience.

- Yellow header
- Search and barcode scanner
- Category selector
- Product selection grid
- Cart panel
- Quantity controls
- Discount section
- Tax summary
- Total amount
- Payment method selector
- Large yellow checkout button

Use a clear checkout hierarchy.

Make this screen practical for small shop counters.

# 5. CUSTOMER SCREEN

Create attractive customer cards.

- Search customers
- Add customer action
- Customer name
- Phone number
- Outstanding amount
- Total purchases
- Last transaction
- Loyalty points

Use different visual indicators for paid and pending amounts.

# 6. INVENTORY SCREEN

Use colourful stock-management cards.

- Total products
- Low stock
- Out of stock
- Expiring soon
- Stock value
- Category filters
- Product search
- Stock movement history
- Reorder recommendations

# 7. AI ASSISTANT SCREEN

Design a friendly AI assistant experience.

- Yellow branded header
- DUKANO AI identity
- Chat interface
- Suggested question cards
- Voice input
- Business insight cards
- Clear source and estimate labels

Example suggested questions:
- How much did I sell today?
- Which products need restocking?
- Show my unpaid customer dues.
- What are my best-selling products?

# 8. MORE SCREEN

Create a colourful icon-grid layout.

Sections:

BUSINESS:
- Purchases
- Suppliers
- Expenses
- Ledger
- Invoices
- Returns

INTELLIGENCE:
- AI Assistant
- Analytics
- Cash Flow
- Business Health
- Reorder Suggestions

MANAGEMENT:
- Staff
- Branches
- Loyalty
- Catalogue
- Automation

SETTINGS:
- Language
- Backup
- Sync
- Security
- Subscription
- Help and Support

# 9. COMPONENT DESIGN SYSTEM

Build reusable Jetpack Compose components:

- DukanoTopBar
- DukanoSearchBar
- DukanoMetricCard
- DukanoActionTile
- DukanoProductCard
- DukanoCustomerCard
- DukanoCategoryChip
- DukanoBanner
- DukanoBottomNavigation
- DukanoFloatingActionButton
- DukanoStatusBadge
- DukanoEmptyState
- DukanoLoadingSkeleton
- DukanoSectionHeader
- DukanoTransactionCard
- DukanoChartCard

All components must use the same spacing, typography, shapes and colour system.

# 10. TYPOGRAPHY AND SPACING

Use a modern readable font system.

- Large bold screen headings
- Medium section headings
- Strong numeric hierarchy
- Clear supporting text
- Comfortable line spacing

Spacing:
- 4dp micro spacing
- 8dp standard spacing
- 12dp compact cards
- 16dp screen padding
- 20dp section separation
- 24dp major separation

Card radius:
- Small: 12dp
- Standard: 16dp
- Large: 20dp
- Promotional banners: 22dp

Buttons:
- Rounded corners
- Strong text contrast
- Comfortable touch targets
- Clear pressed and disabled states

# 11. NAVIGATION

Create a premium bottom navigation bar:

Home | Products | Sales | Customers | More

Requirements:
- Yellow selected indicator
- Clean inactive icons
- Consistent icon sizes
- Smooth selection animation
- Persistent navigation state
- Proper Android back navigation

# 12. ANIMATIONS AND MICRO-INTERACTIONS

Implement subtle animations:

- Card entrance
- Button press
- Navigation selection
- Expandable sections
- Search focus
- Loading skeleton
- Dashboard number updates
- Bottom sheets
- Success feedback

Animations must remain lightweight on budget Android devices.

# 13. DARK MODE

Create a separate professionally designed dark theme.

Do not simply invert colours.

Preserve:
- Brand identity
- Readability
- Contrast
- Card hierarchy
- Status indicators

# 14. RESPONSIVE DESIGN

Support:
- Small Android phones
- Standard Android phones
- Large phones
- Tablets

Use responsive layouts without horizontal overflow.

# 15. DESIGN IMPLEMENTATION RULES

1. First establish the complete design system.
2. Create the theme and reusable components.
3. Implement Home screen.
4. Implement all other screens consistently.
5. Use real navigation.
6. Connect screens to actual application state.
7. Do not create decorative non-functional buttons.
8. Use sample data only for development previews.
9. Preserve offline-first architecture.
10. Test every screen on a physical Android device.

# 16. FINAL VISUAL QUALITY REQUIREMENT

The finished DUKANO application should have the same broad visual energy as a leading Indian quick-commerce app:

- Bright yellow visual identity
- Strong colourful composition
- Beautiful white cards
- Large rounded search interface
- Attractive icons
- Bold readable typography
- Rich banners
- Clean navigation
- Modern micro-interactions
- Premium mobile experience

However, its screens, logo, illustrations, iconography and complete design system must remain original DUKANO assets.

FIRST TASK:

Redesign the Home Dashboard and global design system first.

Show a complete, polished Android implementation using Kotlin and Jetpack Compose.

Do not proceed to all other screens until the Home screen is running correctly.
```
