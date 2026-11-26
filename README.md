# Payload collection-list navigation reproduction

This local SQLite app reproduces the admin shell disappearing when a collection list streams a server-rendered cell. It uses stock Payload 3.94.2, Next.js 16.4.6 with Cache Components and Partial Prefetching, and React 19.3.1.

The Items collection has four rows. Its title cell waits 700 ms so a native search reliably delivers the table before all of its cells finish. The **Browse items** button opens Payload’s standard list drawer against the same collection.

## Run

Use Node.js 24 and run these commands from the repository root.

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm exec playwright install chromium
corepack pnpm seed
corepack pnpm build
corepack pnpm start
```

In another terminal, run `corepack pnpm check`. The probe signs in to the loopback server, opens Items, focuses the native search field, scrolls down 50 px, types **Alpha**, and waits until only the matching row remains. It then opens the list drawer and waits for a row from the unfiltered collection. A MutationObserver tracks whether the admin navigation loses its layout during either interaction.

The regression check should pass when both interactions keep the admin visible and the search preserves the scroll offset. On the official release the check exits with an assertion failure. Chromium keeps the original document and list node, hides the navigation during both interactions, and moves the viewport from 50 px to 0 during the search.

To inspect manually, visit `http://127.0.0.1:13457/admin/collections/items` and sign in as `admin@example.test` with password `local-repro-only`. The SQLite file, fixed credentials and Payload secret are for this local reproduction.

## Reproduce the document drawer independently

With the production server running, open the Items list, wait for the rows, then click **Edit existing item**. This opens Payload’s native document drawer for the first seeded item. Its custom UI field waits one second before rendering **Streamed document field ready**. On Payload 3.94.2 the navigation and the collection behind the drawer briefly disappear. The standard list search and list drawer remain available for comparison.

To test containment, wrap just `<EditDrawer />` in a React `<Suspense fallback={<span>Loading document…</span>}>` boundary in `src/ItemPicker.tsx`, rebuild, and repeat. The drawer’s fallback appears while the navigation and collection stay visible. A loading overlay inside the drawer is how Payload’s v4 implementation presents this state.
