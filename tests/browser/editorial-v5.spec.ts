import { expect, test } from "@playwright/test";

test("homepage retains its editorial hero, moving dots and selected work", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const hero = page.locator("#home");
  await expect(hero.getByRole("heading", { level: 1 })).toContainText("Hephzibah");
  await expect(hero.getByRole("link", { name: /Scroll down & explore/i })).toHaveAttribute("href", "/#selected-work");
  await expect(hero.locator("canvas")).toHaveCount(1);
  await expect(hero.locator("[data-hero-glow]")).toHaveCount(1);
  await expect(page.locator("#selected-work")).toHaveCount(1);
});

test("About, education and process are available in their respective categories", async ({ page }) => {
  await page.goto("/about");
  await expect(page.locator("#about [data-about-biography] p")).toHaveCount(2);
  await page.goto("/education");
  await expect(page.locator("#education article")).toHaveCount(3);
  await page.goto("/services");
  await expect(page.locator("#process ol > li")).toHaveCount(4);
});

for (const width of [320, 375, 768, 1024, 1440]) {
  test("homepage remains within viewport at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.locator("footer").scrollIntoViewIfNeeded();
    const widths = await page.evaluate(() => ({
      document: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth,
    }));
    expect(widths.document).toBeLessThanOrEqual(widths.viewport + 1);
  });
}