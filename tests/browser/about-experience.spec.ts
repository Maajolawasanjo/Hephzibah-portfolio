import { expect, test } from "@playwright/test";

test("About has exclusive biography, principles and mentorship content", async ({ page }) => {
  await page.goto("/about");
  const about = page.locator("#about");
  await expect(about).toBeVisible();
  await expect(about.getByText("I’m Hephzibah Uzorndu,", { exact: false })).toBeVisible();
  await expect(about.locator("[data-about-manifesto]")).toBeVisible();
  await expect(about.locator("[data-about-biography] p")).toHaveCount(2);
  await expect(page.getByRole("heading", { name: "What guides my work." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Sharing the craft." })).toBeVisible();
  await page.goto("/");
  await expect(page.locator("#about")).toHaveCount(0);
});

test("Experience includes the creative journey and real client work", async ({ page }) => {
  await page.goto("/experience");
  const section = page.locator("#experience");
  await expect(section).toBeVisible();
  await expect(section.locator("article")).toHaveCount(4);
  for (const name of ["Sage Academy", "PROMIXRS", "SYNERGY", "SHELLY"]) {
    await expect(section.getByRole("heading", { name })).toBeVisible();
  }
  await expect(page.getByRole("heading", { name: "Working together." })).toBeVisible();
});

for (const width of [320, 375, 768, 1024, 1440]) {
  test("dedicated About and Experience pages fit at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/about", "/experience"]) {
      await page.goto(path);
      await page.locator("footer").scrollIntoViewIfNeeded();
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        pageWidth: document.documentElement.scrollWidth,
      }));
      expect(dimensions.pageWidth).toBeLessThanOrEqual(dimensions.viewport + 1);
    }
  });
}