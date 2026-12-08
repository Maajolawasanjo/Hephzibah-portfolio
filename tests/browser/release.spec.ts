import { expect, test } from "@playwright/test";

test("response hardening headers are present", async ({ request }) => {
  const response = await request.get("/");
  expect(response.ok()).toBe(true);
  expect(response.headers()["x-content-type-options"]).toBe("nosniff");
  expect(response.headers()["x-frame-options"]).toBe("DENY");
  expect(response.headers()["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(response.headers()["permissions-policy"]).toContain("camera=()");
});

test("contact page provides safe fallback when email isn't approved", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.locator("#contact form")).toHaveCount(1);
  const fieldset = page.locator("#contact fieldset");
  if (await fieldset.isDisabled()) {
    await expect(page.locator("#contact-status")).toContainText("Email enquiries are unavailable");
    await expect(page.locator("#contact-status a")).toHaveAttribute("href", "https://wa.me/2348161429116");
  } else {
    await expect(page.locator("#contact form button[type=submit]")).toBeEnabled();
  }
});