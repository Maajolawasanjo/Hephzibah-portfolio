import { test, expect } from "@playwright/test";
import { siteNavigation } from "../../src/config/navigation";
import { homepageShowcaseEntries } from "../../src/content/showcase";

test("all homepage navigation targets exist uniquely", async ({ page }) => {
  await page.goto("/");
  for (const item of siteNavigation) {
    const id = item.href.split("#")[1];
    await expect(page.locator('[id="' + id + '"]')).toHaveCount(1);
  }
  await expect(page.locator("#main-content")).toHaveCount(1);
});

for (const width of [1440, 390]) {
  test("navigation reaches all intended sections at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    for (const item of siteNavigation) {
      const mobile = width < 1280;
      if (mobile) await page.getByRole("button", { name: "Open navigation menu" }).click();
      const nav = page.getByRole("navigation", { name: mobile ? "Mobile navigation" : "Primary navigation" });
      await nav.getByRole("link", { name: item.label, exact: true }).click();
      await expect.poll(() => new URL(page.url()).hash).toBe(item.href.slice(1));
      const target = page.locator('[id="' + item.href.split("#")[1] + '"]');
      await expect(target).toBeInViewport();
    }
  });
}

test("featured projects link to matching gallery entries", async ({ page }) => {
  await page.goto("/");
  for (const project of homepageShowcaseEntries) {
    await expect(page.locator("#selected-work").getByRole("link", { name: "See " + project.title + " in the project gallery" })).toHaveAttribute("href", "/projects#" + project.slug);
  }
  await page.getByRole("link", { name: "All projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  for (const project of homepageShowcaseEntries) {
    await expect(page.locator('[id="' + project.slug + '"]')).toHaveCount(1);
  }
  await page.getByRole("link", { name: "Featured selection" }).click();
  await expect.poll(() => new URL(page.url()).hash).toBe("#selected-work");
});
