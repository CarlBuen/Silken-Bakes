# Silken Bakes browser app and cross-device sync setup

The app keeps a separate SQLite database on each device so it can work offline. The Electron desktop app stores its database in the local app-data folder; the browser/PWA stores its database in that browser's IndexedDB. Optional sync copies supported business records (including product images) between those databases through your private Supabase project. Sync is disabled until you configure and explicitly enable it.

## Run the browser app on this computer

1. In the project folder, run `npm run start:pwa`.
2. Open `http://127.0.0.1:4173` in a browser.

This local preview is intentionally limited to the current computer. It is not a public website and is not reachable from a phone/tablet on your network.

## Use the app on phones, tablets, and other computers

1. Build the static PWA with `npm run build:pwa`. The deployable files are written to `dist`.
2. Deploy the contents of `dist` to a private static host that serves the site over HTTPS. Do not publish business records or Supabase service-role credentials with the static files.
3. Open the HTTPS address on each device. In a supported browser, use its **Install app** or **Add to Home Screen** option. The app shell can then load offline after the first successful online visit.
4. Configure the same Supabase project and owner account on each device using the steps below. The local browser database starts separately; records are not shared until sync is configured and run.

No hosting provider or Supabase project has been configured for you. The local preview/build alone does not provide remote access or cross-device sharing.

## Before starting

- Choose the device that currently has the correct business records as the **primary device**.
- Close the app on that device and make a backup before updating it. In PowerShell, run:

  ```powershell
  $source = Join-Path $env:APPDATA 'silken-bakes-business-manager\data\silken-bakes.sqlite3'
  if (-not (Test-Path -LiteralPath $source)) { throw "Database not found: $source" }
  $backup = Join-Path $env:USERPROFILE ("Documents\silken-bakes-pre-sync-" + (Get-Date -Format 'yyyyMMdd-HHmmss') + '.sqlite3')
  Copy-Item -LiteralPath $source -Destination $backup
  Get-Item -LiteralPath $backup | Select-Object FullName, Length
  ```

- Do not enable sync on another device that already has different business records until those records have been backed up and reconciled. The sync service identifies records by stable IDs; it does not merge separate local copies based on matching names.
- Decide which Supabase project and owner account to use. After sync is first enabled on a device, its project and owner account are locked to prevent accidental data transfer to another account.

## Create the private Supabase project

1. Create a Supabase account and a private project. Choose a strong owner password and keep it private.
2. In the project, create the owner user under **Authentication / Users**. The desktop app does not provide account registration. Complete any email-confirmation requirement before signing in.
3. Open the project's **SQL Editor**.
4. In this workspace, open `supabase/migrations/001_sync_records.sql`, copy its full contents into the SQL Editor, and run it in the intended project.
5. Then run the full contents of `supabase/migrations/002_orders_sync_entities.sql`. This enables the order entities in the sync allowlist and is safe to run after the first migration.
6. In the Supabase project settings, copy the **Project URL** and the **publishable key**.

   **Never use or share a service-role key.** The app must only be given the publishable key. Do not send your password or keys to anyone.

## Connect a primary device

1. Start the updated Silken Bakes app. Electron applies additive SQLite migrations during startup. Make a fresh backup first to protect existing desktop data.
2. Open **Settings** and go to **Use your records across devices**.
3. Enter the Project URL and publishable key, then save them.
4. Sign in with the owner email and password created in Supabase.
5. Choose **Enable sync**. This prepares the local queue but does not upload records.
6. Review the pending record count. Select **Sync now** and confirm the first transfer only when you are ready to send those records to your Supabase project.
7. Leave the app open and online until the initial transfer completes. Check the status message for errors.

## Connect another device

1. Open the deployed HTTPS PWA or start the updated desktop app. The PWA creates its own browser-local database; it does not read the Electron database file.
2. Configure the **same Project URL and publishable key**, and sign in with the **same owner account**.
3. Enable sync, then choose **Sync now** to download the primary device's records.

Once initial sync is complete, the app syncs changes while it is open and connected. It checks about every 30 seconds; changes made offline remain in the local queue until a connection is available. If the same record is edited differently on two offline devices, the app pauses that record for your review rather than silently replacing either copy. In the browser app, the refresh token is held in session storage, so you may need to sign in again after ending the browser session.

## Important limitations

- This feature is optional and disabled by default. Local SQLite continues to work without an internet connection.
- Browser data is isolated by browser profile and website origin. Clearing site data can delete the local-only database; keep independent backups and verify sync before relying on another device.
- No Supabase project has been configured by this implementation, and no business records have been uploaded.
- Enabling sync includes customer order information such as names, contact numbers, delivery addresses, customer notes, order items, prices, and payment/fulfillment statuses. Only enable it for a private project and owner account you control.
- A device is permanently bound in-app to the owner account and project chosen when sync is first enabled. Contact the project maintainer before enabling if you are unsure; do not try to work around this by changing local database contents.
- Sync covers ingredients, product categories/products/versions, recipes, costing records, orders, and order items. Inventory and finance modules are not included.
- Keep independent backups. Cloud sync is not a substitute for a backup and does not provide a one-click restore workflow.
