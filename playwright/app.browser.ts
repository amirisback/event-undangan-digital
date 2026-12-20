import { test, expect } from "@playwright/test";

test.describe("Temu Karya Kreatif 2027 Browser E2E", () => {
  test("homepage renders personalized invitation greeting and RSVP CTA", async ({
    page,
    request,
  }) => {
    const healthRes = await request.get("/api/health");
    expect(healthRes.ok()).toBe(true);
    const healthJson = await healthRes.json();
    expect(["ok", "degraded"]).toContain(healthJson.status);

    await page.goto("/?to=Budi+Santoso");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByText("Budi Santoso")).toBeVisible();
    await expect(page.locator('a[href^="/rsvp"]').first()).toBeVisible();
  });

  test("404 fallback page renders cleanly for unknown routes", async ({
    page,
  }) => {
    const response = await page.goto("/route-does-not-exist-404");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator('a[href="/"]')).toBeVisible();
  });

  test("sample e-ticket page renders digital pass cleanly", async ({
    page,
  }) => {
    await page.goto("/tiket/TKK-2027-DEMO");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.getByText("TKK-2027-DEMO").first()).toBeVisible();
  });
});
