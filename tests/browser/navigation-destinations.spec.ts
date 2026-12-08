import { test, expect } from "@playwright/test";
import { siteNavigation } from "../../src/config/navigation";
import { homepageShowcaseEntries } from "../../src/content/showcase";

test("homepage introduces the portfolio instead of duplicating its full pages", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#home")).toHaveCount(1);
  await expect(page.locator("#selected-work")).toHaveCount(1);
  for (const id of ["about", "experience", "education", "skills", "toolkit", "services", "process", "contact"]) {
    await expect(page.locator("#" + id)).toHaveCount(0);
  }
  await expect(page.getByRole("link", { name: "Meet the designer" })).toHaveAttribute("href", "/about");
});

test("every navigation category has a distinct, navigable page", async ({ page }) => {
  for (const item of siteNavigation) {
    await page.goto(item.href);
    await expect(page.locator("#main-content")).toHaveCount(1);
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator('nav[aria-label="Primary navigation"] a[aria-current="page"]')).toHaveAttribute("href", item.href);
  }
});

for (const width of [1440, 390]) {
  test("navigation reaches each dedicated page at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    for (const item of siteNavigation) {
      const mobile = width < 1280;
      if (mobile) await page.getByRole("button", { name: "Open navigation menu" }).click();
      const nav = page.getByRole("navigation", { name: mobile ? "Mobile navigation" : "Primary navigation" });
      await nav.getByRole("link", { name: item.label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(item.href === "/" ? "/$" : item.href + "$"));
    }
  });
}

test("featured projects lead to the deeper project gallery", async ({ page }) => {
  await page.goto("/");
  for (const project of homepageShowcaseEntries) {
    await expect(page.locator("#selected-work").getByRole("link", { name: "See " + project.title + " in the project gallery" }))
      .toHaveAttribute("href", "/projects#" + project.slug);
  }
  await page.getByRole("link", { name: "All projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  for (const project of homepageShowcaseEntries) {
    await expect(page.locator('[id="' + project.slug + '"]')).toHaveCount(1);
  }
});