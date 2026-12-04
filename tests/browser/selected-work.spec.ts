import { expect, test } from "@playwright/test";

test("five visual project previews appear without decorative dividers or invented case studies", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#selected-work");
  await expect(section.getByRole("heading", { level: 2, name: "selected projects" })).toBeVisible();
  await expect(section.locator("article")).toHaveCount(5);
  for (const name of ["PROMIXRS", "SYNERGY", "SHELLY", "Editorial Exploration", "Campaign Concepts"]) {
    await expect(section.getByRole("heading", { level: 3, name })).toBeVisible();
  }
  await expect(section.getByRole("link", { name: /All projects/ })).toHaveAttribute("href", "/projects");
  await expect(section.locator("a[href^='/projects#']")).toHaveCount(5);
  await expect(section.getByText("Layout study · Not client work")).toHaveCount(2);
  await expect(section.getByText("Visual preview · Real artwork to follow")).toHaveCount(3);
  await expect(section.locator("hr")).toHaveCount(0);
  await expect(section.locator("a[href^='/work/']")).toHaveCount(0);
  await expect(page.locator("#more-work")).toHaveCount(0);
});

test("full project gallery has eight original visual placeholders and clear status labels", async ({ page }) => {
  await page.goto("/projects");
  await expect(page.getByRole("heading", { level: 1, name: "project gallery." })).toBeVisible();
  const items = page.locator("section article");
  await expect(items).toHaveCount(8);
  await expect(page.locator("[data-showcase-type='verified-client']")).toHaveCount(3);
  await expect(page.locator("[data-showcase-type='layout-study']")).toHaveCount(5);
  await expect(page.locator("section hr")).toHaveCount(0);
  await expect(page.locator("section a[href^='/work/']")).toHaveCount(0);
  for (const article of await items.all()) {
    await expect(article.locator("img")).toHaveAttribute("src", /\/showcase\//);
    await expect(article.getByText("Visual preview", { exact: true })).toBeVisible();
  }
});

test("the homepage previews open the matching gallery entry", async ({ page }) => {
  await page.goto("/");
  await page.locator("#selected-work a[href='/projects#synergy']").click();
  await expect(page).toHaveURL(/\/projects#synergy$/);
  await expect(page.locator("#synergy")).toBeVisible();
});

test("original SVG preview assets resolve locally", async ({ request }) => {
  for (const name of ["commerce", "technology", "fashion", "editorial", "campaign", "stationery", "photo", "social"]) {
    const response = await request.get("/showcase/" + name + ".svg");
    expect(response.status(), name).toBe(200);
    expect(response.headers()["content-type"]).toContain("image/svg+xml");
    expect(await response.text()).toContain("<svg");
  }
});

for (const width of [320, 375, 768, 1024, 1440]) {
  test("featured work and gallery have no horizontal overflow at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/projects"]) {
      await page.goto(path);
      await page.locator(path === "/" ? "#selected-work" : "#projects-gallery-heading").scrollIntoViewIfNeeded();
      const sizes = await page.evaluate(() => ({
        documentWidth: document.documentElement.scrollWidth,
        viewport: document.documentElement.clientWidth,
      }));
      expect(sizes.documentWidth).toBeLessThanOrEqual(sizes.viewport + 1);
    }
  });
}
