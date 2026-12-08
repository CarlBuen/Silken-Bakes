# Changelog

## Unreleased

- Added a browser/PWA client that reuses the existing ingredient, product, recipe, costing, order, and optional sync services.
- Added SQL.js with IndexedDB persistence using the existing additive SQLite migrations, plus browser-scoped session-token storage for optional Supabase sync.
- Added the PWA manifest, offline app-shell service worker, secure static preview/build scripts, and browser-compatible costing snapshot hashing.
- Adapted the shared layout for narrow screens with horizontally scrollable navigation and responsive page spacing.
- Added browser database persistence, session storage, and cross-runtime hashing tests.
- Cross-device use still requires a private HTTPS deployment and owner-configured Supabase project. PWA storage is separate from Electron local data; no hosting, project setup, or data transfer has occurred.
- Reworked the primary Costing screen into a simple current-price recipe calculator with live markup, editable selling price, per-piece/per-batch profit, and persistent costing snapshots.
- Added the Ingredient Requirements Calculator with validated order/serving counts, precise recipe scaling, exact ingredient demand, and full-batch preparation quantities.
- Prevented zero-priced ingredients from appearing as complete costing totals or being saved through the simple calculator, while clearly identifying them for correction.
- Made detailed costing previews recalculate automatically after edits and explained which missing inputs keep the simple save action disabled.
- Kept existing costing snapshots and advanced tools intact in a collapsed secondary section; added focused tests for proportional requirements, batch rounding, pricing revenue, and missing-price warnings.
- Added a product image crop editor with drag positioning, keyboard nudging, zoom, center reset, and a consistent saved 3:2 image frame.

## 0.1.0 - 2026-12-06

- Initialized the secure Electron desktop application shell.
- Added a restricted preload API and validated startup-status IPC handler.
- Added local SQLite database initialization with a migration baseline using Electron's bundled SQLite API.
- Added placeholder navigation and the initial design system.
- Added project roadmap and architecture documentation.
- Added the ingredient database with a versioned SQLite migration, validated add/edit forms, search, filters, sorting, archive/restore, and purchase history.
- Added fixed-point unit normalization and PHP-centavo cost calculations, with the live unit-cost preview.
- Added isolated calculation, persistence, history, filtering, and archive/restore tests.
- Applied the Silken Bakes Cherry Blossom × Deep Berry palette across the application shell, navigation, ingredient forms, tables, dialogs, and focus states.
- Added SQLite migration v3 for product categories, products, and independently identifiable product versions without resetting existing data.
- Added product creation/editing, inline custom categories, local image validation, database-backed summaries, grid/list views, search, filters, sorting, details, and archive/restore.
- Added version creation/editing, descriptive version duplication with new IDs, and independent version archive/restore.
- Added product-service tests for validation, uniqueness, filtering, version independence, images, migration, and persistence alongside the existing ingredient tests.
- Added incremental SQLite migration v4 for managed product categories and recipe records, including composite product-version relationships, ingredient references, unit constraints, and supporting indexes.
- Added product-category create, rename, description, archive, and restore operations while retaining existing product/category references.
- Added transactional recipe services and validated IPC for product- and version-specific recipes, ingredient assignments, fixed-point quantities and yields, archive/restore, and Costing retrieval.
- Added the Recipes and Product Categories interfaces with searchable ingredient selection, compatible measurement units, recipe yield and instructions, and recipe ingredient editing.
- Prevented changing an ingredient's weight/volume/count group while a recipe references it, avoiding invalidating existing recipe unit assignments.
- Added focused recipe-service and product-category tests for validation, persistence, associations, and category management.
- Added incremental SQLite migration v5 for custom costing categories and immutable costing, ingredient, additional-cost, and pricing snapshots.
- Added a main-process costing service for fixed-point recipe ingredient costs, fixed and per-unit costs, percentage costs, margin/markup/manual pricing, rounding, profits, and source-change review status.
- Added a validated ingredient-by-ID service and IPC lookup so costing reads current ingredient purchase data without loading price-history rows.
- Calculated recipe lines from exact package price and normalized package quantity, rounding once to centavos while retaining four-decimal unit-cost display.
- Added restricted IPC and preload APIs for cost previews, explicit snapshot saves, category management, overview, and cost history.
- Added the branded Costing workspace with product/version/recipe selection, additional-cost and category management, cost breakdowns, pricing comparisons, snapshot history, and needs-review indicators.
- Fixed costing validation to use the ingredient service's normalized purchase quantity field.
- Added focused costing calculation, snapshot persistence, source-price-change, markup, margin, and category validation tests.
- Verified the Phase 1-4 automated suite (20 passing, 0 failing), launched the Electron app, and confirmed the local database reached migration v5 after creating a verified pre-migration backup. Visual UI workflow inspection remains pending because rendered window capture was unavailable.
- Added incremental SQLite migration v6 for stable sync identities, outbox/revision tracking, owner binding, conflict history, and guarded remote record application.
- Added optional owner-authenticated Supabase sync through the Electron main process, with restricted IPC, encrypted refresh-token storage, owner-only SQL/RLS/RPC, explicit first-transfer confirmation, offline queuing, and manual conflict resolution.
- Added sync settings guidance and a Supabase setup guide. Live sync still requires the owner to create/configure a Supabase project and run the supplied SQL; no business data has been uploaded.
- Added tests for sync account/project binding and updated the full suite to 27 passing tests, 0 failing.
- Added incremental SQLite migration v7 for orders and order items, with centavo constraints, method-specific fulfillment checks, historical product/costing references, indexes, and optional sync triggers.
- Added transactional order creation and editing using saved Costing prices, integer-centavo totals, immutable order-line price snapshots, customer details, simple Paid/Unpaid payment tracking, and independent fulfillment updates.
- Added the Orders workspace with multi-product entry, saved pricing options, search and filters, order summaries, details/editing, cancellation confirmation, status indicators, and dashboard summaries with upcoming pickups and deliveries.
- Extended sync serialization and relationship resolution for orders and order items. Added the follow-up Supabase SQL migration and documented that enabling sync transfers customer order contact/address information.
- Added focused tests for order creation, multi-item totals, edits, saved-price retention after costing updates and database reopen, independent statuses, validation, dashboard data, and order sync relationships.
- Verified the complete automated suite: 35 tests passed, 0 failed. Syntax-checked 44 JavaScript files. The Electron UI was not visually inspected, and the user's existing database has not been migrated to v6/v7; make a fresh backup before its next app startup.
- Added a renderer guard with a clear message when the UI is opened without Electron's restricted database preload bridge.
