# next-use-offline-chunk-repro

A reproduction for a Next.js issue, created from [`reproduction-template`](https://github.com/vercel/next.js/tree/canary/examples/reproduction-template).

## The app

- `next.config.ts` turns on `cacheComponents`, `partialPrefetching`, and `experimental.useOffline`.
- `/` links to `/other`.
- `/other` renders a client component (`app/other/counter.tsx`) that no other page uses, inside a Suspense boundary.
- `app/offline-status.tsx` shows `Waiting for connection…` while `useOffline` returns `true`.

## To reproduce

### In the browser

1. `pnpm install && pnpm build && pnpm start`
2. Open http://localhost:3000 and wait for the page to finish loading.
3. In DevTools, open the Network panel and set throttling to **Offline**.
4. Click **Go to the other page**. `Waiting for connection…` appears.
5. Wait about 2 seconds, then set throttling back to **No throttling**.

### With Playwright

```sh
pnpm install
pnpm exec playwright install chromium
pnpm build
pnpm test
```

`tests/offline.spec.ts` runs the steps above (offline for 1.5 s) and, as a control, the same navigation while online. The [Reproduce](../../actions/workflows/reproduce.yml) workflow runs it on every push against a Turbopack build and a webpack build (`next build --webpack`).
