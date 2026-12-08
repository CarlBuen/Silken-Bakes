# Project Plan

## Purpose

Silken Bakes Business Manager is a private, offline-capable application for managing the business. It includes an Electron desktop client and a responsive, installable browser/PWA client. It is not a customer-facing website and does not provide online ordering, customer accounts, or online payments.

## Architecture

- **Electron main process:** Owns the application window, local database connection, and IPC handlers.
- **Preload bridge:** Exposes only the explicitly allowed renderer APIs.
- **Renderer:** Uses HTML, CSS, and vanilla JavaScript; it has no unrestricted Node.js or direct database access.
- **Desktop database:** SQLite is provided by Electron's bundled Node.js runtime and stored in Electron's per-user application data directory.
- **Browser database:** The PWA uses the same SQLite schema and business services through SQL.js, persisting its local database in IndexedDB for offline use.
- **Optional cross-device sync:** Each client keeps its own offline database. When explicitly enabled, selected business records sync through the owner's Supabase project using row-level security.
- **Ingredient calculations:** Purchase prices are stored as integer PHP centavos and quantities as fixed-point values normalized to grams, milliliters, or pieces. Unit-cost display uses four decimal places with half-up rounding.

## Verification

- `npm test` passes all 38 tests; `npm run build:pwa` succeeds; `node --check` passes for 55 JavaScript files.
- The built PWA loaded in a browser with the local database ready and service worker controlling the page. Read-only ingredient/order API calls worked, and the 375-pixel mobile viewport had no horizontal page overflow.
- The offline app shell is precached by the service worker, but a full offline reload was not verified. No Supabase project or HTTPS host is configured, so cross-device sync and deployment remain unverified.
- The existing local database was observed at migration version 5. Migrations v6 and v7 are covered by automated temporary-database tests but have not been applied to the user's database.
- A prior pre-v5 backup exists, but it may not contain later business records. Make a fresh backup before the next app launch applies migrations v6/v7.
- The Electron Orders UI was not launched or visually exercised in this task; validation covered services, temporary SQLite databases, and JavaScript syntax.

## Phase 3 product and recipe module

- Products and versions use stable database identifiers and are archived rather than deleted.
- Product categories can be created, renamed, described, archived, restored, and assigned to products.
- Optional product images are validated PNG, JPEG, or WebP files up to 2 MB and stored in the local SQLite database.
- Product image uploads include a 3:2 crop editor with drag-to-position, keyboard nudging, zoom, and reset-to-center controls. The adjusted crop is saved with the product and can be reopened for editing.
- Product versions contain descriptive size, servings, and packaging fields and retain stable IDs for recipe assignment.
- Recipes can be associated with a product or one of its versions, with fixed-precision yield and ingredient quantities, preparation notes, and archive/restore.
- Recipe ingredient references use Phase 2 ingredient IDs and permit only compatible weight, volume, or count units.
- An ingredient's measurement group cannot be changed while recipes reference it; create a separate ingredient when the physical dimension changes.
- Recipe records and ingredient lines are saved transactionally. No recipe revision snapshots or costing calculations are implemented in this phase.
- `getCostingCatalog()` exposes active products, versions, recipes, and their referenced ingredient quantities for the future Costing module without duplicating those records.

## Phase 4 costing and pricing module

- The primary Costing screen is a simple recipe-based calculator. Product, variant, recipe, ingredient quantities, recipe yield, and current purchase prices come from the existing ingredient/product/recipe services; no duplicate master records are created.
- The calculator displays each ingredient's recipe quantity, base-unit cost, and line cost; sums ingredient cost per batch; calculates cost per finished unit; and applies a user-entered markup immediately. A manual selling-price override updates unit and batch profit and revenue.
- Zero-priced ingredients are identified as missing/unusable price inputs. Batch totals, price outputs, and saving are withheld until their purchase prices are corrected; the displayed zero is never presented as a complete recipe cost.
- Ingredient Requirements Calculator uses integer order and serving counts, scales each saved recipe quantity proportionally, and shows both exact demand and quantities for the practical whole-batch count. It does not update inventory or create orders.
- Simple pricing snapshots use the existing immutable costing history, so prior records remain unchanged and new prices remain available to the existing order-price catalog.
- Existing advanced costing and historical snapshot tools remain available in a collapsed secondary section for backward compatibility; no costing records or schema are removed.
- Costings use active product/version recipes and the latest Phase 2 ingredient purchase costs. Existing ingredient, product, and recipe records remain the source of truth.
- Ingredient quantities are normalized within their weight, volume, or count group. Recipe line costs use the exact integer-centavo purchase-price/package-quantity ratio and round half-up to centavos; four-decimal unit costs remain available for display.
- Recipe ingredient costs, fixed-per-batch costs, per-finished-unit costs, and percentage costs are calculated without counting percentage-on-percentage costs. Percentage costs can use ingredient subtotal or base production cost.
- Custom cost categories can be created, renamed, archived, and restored; archived category names remain in saved cost snapshots.
- Target-margin, markup, and manual selling-price methods are available, with configurable price rounding, unit/batch profit, actual margin/markup, and suggested prices at comparison margins.
- Saving a costing is explicit and creates immutable ingredient, additional-cost, price, and source snapshots. A changed recipe or current ingredient purchase cost marks the latest costing as needing review.
- Cost history remains locally stored and includes its historical ingredient prices, quantities, units, and saved prices. The Costing module itself does not include order, inventory, expense, or reporting features; order management is implemented separately in Phase 5.

## Phase 5 order management

- Orders are created from saved product/version costing prices. Multiple products can be added, and each line stores its product, version, recipe, costing source, unit selling-price snapshot, quantity, and subtotal.
- Order totals use integer centavos for line subtotals, discounts, delivery fees, and grand totals. Editing an unchanged order line preserves its original saved selling price even after a newer costing is saved.
- Customer and fulfillment details, order items, payment status/method, and notes are stored in SQLite. Payment is limited to Paid/Unpaid and remains independent from method-specific fulfillment statuses.
- Order list search, date/payment/fulfillment/method filters, sorting, summary cards, details, editing, payment updates, fulfillment updates, and cancellation are implemented. The dashboard reads current order summaries and upcoming pickups/deliveries.
- SQLite migration v7 adds the order tables, integrity checks, indexes, and optional sync identity/triggers. Automated tests use temporary databases; the user's existing database still requires a fresh backup before its next startup applies migrations v6/v7.
- Orders are included in optional cross-device sync. The owner must run both supplied Supabase SQL migrations before syncing. Sync remains disabled by default; customer contact/address/order information will be transferred only if the owner enables and confirms sync.
- Phase 5 has not been visually exercised in the Electron window. No live Supabase project has been configured, no production database migration has been applied for this phase, and no business data has been uploaded.

## Optional cross-device sync

- Sync is disabled by default; each local SQLite database remains the source of truth for offline work. Electron actions use restricted IPC and make network requests in the main process; the browser client uses its own restricted business API and contacts only the configured Supabase endpoint allowed by its CSP.
- SQLite migration v6 adds stable sync IDs, change tracking, an outbox, remote revisions, conflict records/history, and a remote-apply guard without replacing existing business rows.
- Supabase schema and RPC SQL is provided in `supabase/migrations/001_sync_records.sql`. It scopes remote rows to the authenticated owner, uses row-level security, revision checks, and tombstones.
- Sync covers the ingredient, product/category/version, recipe, costing, order, and order-item records. It does not add inventory, expenses, or other future modules.
- Passwords are not stored. Electron refresh tokens use Electron `safeStorage`; browser refresh tokens are held in session-scoped storage. Both clients reject changing the linked project or owner after sync is enabled.
- Records remain local until the owner enables sync and explicitly confirms the first transfer. Later sync runs while the app is open, including after offline edits. Conflicts require an owner choice and retain resolution history.
- Live cloud sync is **not configured or active**: the owner must create a Supabase project/account, run the supplied SQL migration, and connect the app. No business data has been uploaded or sent to a cloud project by this implementation.
- Follow `SUPABASE_SYNC_SETUP.md` for setup, first-transfer safety, and multi-device instructions.

## Responsive browser/PWA client

- The existing business services are reused in a browser runtime; the renderer receives the same restricted `window.businessManager` method surface as the Electron preload.
- SQL.js runs the shared SQLite migrations and schema. IndexedDB stores the binary database on each browser/device, so browser records remain local and usable offline after the app shell has been installed/cached.
- `npm run build:pwa` creates the static app in `dist`. `npm run start:pwa` rebuilds and serves a local preview at `http://127.0.0.1:4173`; that loopback preview is intentionally not exposed to the local network.
- For phones/tablets and installation, deploy the contents of `dist` to a private HTTPS host. The PWA cannot share records across devices until the owner configures the same Supabase project/account and explicitly syncs on each device.
- Browser sync refresh tokens are held in `sessionStorage` for the current browser session; users may need to sign in again after closing the browser. The Electron client continues to store refresh tokens using Electron `safeStorage`.
- The PWA/browser database is separate from the Electron app's local SQLite file. Existing desktop records are not copied automatically; use the configured Supabase sync workflow to transfer them.
- No hosting provider, Supabase project, credentials, or cross-device transfer has been configured. Do not treat the local preview or PWA build as a deployed/shared service.

## Roadmap

| Phase | Scope | Status |
| --- | --- | --- |
| 1. Project foundation and application shell | Secure Electron setup, local database initialization, navigation, and design foundation | Complete |
| 2. Ingredient database | Shared ingredient records, purchase-cost calculations, price history, search, archive, and restore | Complete |
| 3. Product and recipe management | Product catalog, managed categories, flexible versions, recipes, ingredient assignments, and batch yield | Implemented; automated tests pass |
| 4. Costing and selling-price calculator | Simple live recipe costing, markup pricing, and order-based ingredient requirements using existing records | Implemented; automated tests pass |
| 5. Manual order management | Multi-item customer orders, saved price snapshots, simple payment tracking, and fulfillment | Implemented; automated tests pass; visual inspection pending |
| 6. Recipe revisions and enhanced cost history | Preserve historical costing while revising recipes | Planned |
| 7. Production and inventory | Production schedules, inventory, and stock usage | Planned |
| 8. Expenses, finance, and reports | Business expenses and reporting | Planned |
| 9. Backup, restore, exports, testing, and packaging | Local data portability and release readiness | Planned |
| Optional cross-device sync | Owner-only Supabase sync with offline local storage | Implemented; requires owner project setup and runtime verification |
| Responsive browser/PWA client | Browser-based, installable, offline-capable client for computer, phone, and tablet | Implemented; static HTTPS hosting and owner sync setup remain |

Future phases must preserve historical business data, use transactions for related changes, and use migrations for database structure changes. Monetary calculations will use PHP and a consistent precision and rounding policy.
