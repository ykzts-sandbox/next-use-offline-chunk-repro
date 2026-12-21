import { expect, test, type Page } from "@playwright/test";

// Long enough to outlast Turbopack's own single chunk retry (200–600 ms).
const OFFLINE_MS = 1500;

async function openHome(page: Page) {
  await page.goto("/");
  const link = page.getByRole("link", { name: "Go to the other page" });
  // Click only after hydration, so the click is a client-side navigation.
  await expect
    .poll(() =>
      link.evaluate((el) =>
        Object.keys(el).some((key) => key.startsWith("__reactProps$"))
      )
    )
    .toBe(true);
  return link;
}

test("control: the navigation completes while online", async ({ page }) => {
  const link = await openHome(page);
  await link.click();
  await expect(page).toHaveURL("/other");
  await expect(
    page.getByRole("button", { name: "Clicked 0 times" })
  ).toBeVisible();
});

test("the navigation completes after the connection comes back", async ({
  page,
  context,
}) => {
  const link = await openHome(page);

  // `next dev` adds its own role="status" indicator, so match by text.
  const waiting = page
    .getByRole("status")
    .filter({ hasText: "Waiting for connection…" });

  await context.setOffline(true);
  await link.click();
  await expect(waiting).toBeVisible();
  await page.waitForTimeout(OFFLINE_MS);
  await context.setOffline(false);

  await expect(waiting).toBeHidden();
  await expect(page).toHaveURL("/other");
  await expect(
    page.getByRole("button", { name: "Clicked 0 times" })
  ).toBeVisible({ timeout: 10_000 });
});
