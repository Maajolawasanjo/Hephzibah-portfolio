import { expect, test } from "@playwright/test";
import { homepageShowcaseEntries, showcaseEntries } from "../../src/content/showcase";
import { portfolioProjects } from "../../src/content/project-collections";

test("homepage shows five artwork previews that link to their own project pages", async ({ page }) => {
  await page.goto("/");
  const work = page.locator("#selected-work");
  await expect(work.getByRole("heading", { name: "selected projects" })).toBeVisible();
  await expect(work.locator("article")).toHaveCount(homepageShowcaseEntries.length);
  await expect(work.getByRole("link", { name: /All projects/i })).toHaveAttribute("href", "/projects");

  for (const entry of homepageShowcaseEntries) {
    const preview = work.locator("#" + entry.slug);
    await expect(preview.locator("img")).toHaveAttribute("alt", entry.imageAlt);
    await expect(preview.getByRole("link", { name: "View " + entry.title + " project" }))
      .toHaveAttribute("href", "/projects/" + entry.slug);
  }
});

test("projects listing follows the reference search, filters and two staggered columns", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/projects");
  await expect(page.getByRole("heading", { level: 1, name: /Creative work, made visible/i })).toBeVisible();
  const grid = page.locator("[data-projects-grid]");
  await expect(grid).toBeVisible();
  await expect(grid.locator(":scope > div")).toHaveCount(2);
  await expect(page.locator("[data-portfolio-project]")).toHaveCount(Math.min(12, portfolioProjects.length));

  const offset = await grid.locator(":scope > div").evaluateAll((columns) =>
    columns[1].getBoundingClientRect().top - columns[0].getBoundingClientRect().top
  );
  expect(offset).toBeGreaterThan(20);
  await expect(page.getByRole("button", { name: "All", exact: true })).toHaveAttribute("aria-pressed", "true");
});

test("category filters and search narrow the project listing", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "Brand Identity", exact: true }).click();
  await expect(page.getByRole("button", { name: "Brand Identity", exact: true })).toHaveAttribute("aria-pressed", "true");
  const cards = page.locator("[data-portfolio-project]");
  await expect(cards).toHaveCount(portfolioProjects.filter(project => project.category === "Brand Identity").length);

  await page.getByRole("button", { name: "Search projects" }).click();
  await page.getByRole("searchbox", { name: /Search by name/i }).fill("Shelly");
  await expect(cards).toHaveCount(1);
  await expect(cards.first().getByRole("heading", { name: /Shelly/i })).toBeVisible();
  await page.getByRole("searchbox", { name: /Search by name/i }).fill("nothing matches this text");
  await expect(page.getByRole("heading", { name: "No matching projects." })).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(cards).toHaveCount(Math.min(12, portfolioProjects.length));
});

test("show more retains discoverability of the complete original artwork collection", async ({ page }) => {
  await page.goto("/projects");
  if (portfolioProjects.length > 12) {
    await page.getByRole("button", { name: /Show more projects/i }).click();
    await expect(page.locator("[data-portfolio-project]")).toHaveCount(Math.min(24, portfolioProjects.length));
  }
  expect(portfolioProjects.reduce((count, project) => count + project.artwork.length, 0))
    .toBe(showcaseEntries.filter(entry => entry.imageSource === "original-artwork").length);
});

test("project detail shows genuine artwork and limits lightbox navigation to that project", async ({ page }) => {
  const project = portfolioProjects.find(project => project.artwork.length > 1);
  expect(project).toBeDefined();
  await page.goto("/projects/" + project!.slug);
  await expect(page.getByRole("heading", { level: 1, name: project!.title })).toBeVisible();
  await expect(page.locator("#project-work-heading")).toBeVisible();
  await expect(page.locator("section[aria-labelledby='project-work-heading'] article"))
    .toHaveCount(project!.artwork.length);

  await page.getByRole("button", { name: "Enlarge " + project!.artwork[0].title }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText("1 / " + project!.artwork.length)).toBeVisible();
  await dialog.getByRole("button", { name: "Next image" }).click();
  await expect(dialog.getByText("2 / " + project!.artwork.length)).toBeVisible();
  await dialog.getByRole("button", { name: "Close enlarged artwork" }).click();
  await expect(dialog).toBeHidden();
});

for (const width of [320, 390, 768, 1440]) {
  test("project collection and detail pages do not overflow at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/projects", "/projects/" + portfolioProjects[0].slug]) {
      await page.goto(path);
      const dimensions = await page.evaluate(() => ({
        pageWidth: document.documentElement.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
      }));
      expect(dimensions.pageWidth).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
    }
  });
}
