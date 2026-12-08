import { expect, test } from "@playwright/test";
import { siteNavigation } from "../../src/config/navigation";

test("homepage has valid landmarks and links to actual category pages", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("main#main-content")).toHaveCount(1);
  await expect(page.locator("footer")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  await expect(nav.getByRole("link")).toHaveCount(siteNavigation.length);
  for (const item of siteNavigation) {
    await expect(nav.getByRole("link", { name: item.label, exact: true })).toHaveAttribute("href", item.href);
  }
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
});

for (const width of [320, 375, 768, 1024, 1440]) {
  test("no horizontal overflow on homepage at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.locator("footer").scrollIntoViewIfNeeded();
    const sizes = await page.evaluate(() => ({
      document: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth,
    }));
    expect(sizes.document).toBeLessThanOrEqual(sizes.viewport + 1);
  });
}

test("mobile disclosure offers visible focus and Escape support", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open navigation menu" });
  await toggle.click();
  const nav = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(nav).toBeVisible();
  await expect(nav.getByRole("link", { name: "Home" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(nav).toBeHidden();
});

test("reduced motion leaves content accessible", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  const opacity = await page.locator("h1").evaluate(element => getComputedStyle(element).opacity);
  expect(opacity).toBe("1");
});

test("contact controls are accessible on the dedicated page", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.locator("#contact")).toHaveCount(1);
  await expect(page.getByRole("link", { name: "WhatsApp" })).toBeVisible();
  await expect(page.locator("#contact form")).toHaveCount(1);
});