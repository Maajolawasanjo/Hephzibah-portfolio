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
  await expect(section.getByText("Visual reference · Not client work")).toHaveCount(2);
  await expect(section.getByText("Reference image · Original client artwork to follow")).toHaveCount(3);
  await expect(section.locator("hr")).toHaveCount(0);
  await expect(section.locator("a[href^='/work/']")).toHaveCount(0);
  await expect(page.locator("#more-work")).toHaveCount(0);
});

test("full project gallery has seven supplied references and one temporary preview", async ({ page }) => {
  await page.goto("/projects");
  await expect(page.getByRole("heading", { level: 1, name: "project gallery." })).toBeVisible();
  const items = page.locator("section article");
  await expect(items).toHaveCount(8);
  await expect(page.locator("[data-showcase-type='verified-client']")).toHaveCount(3);
  await expect(page.locator("[data-showcase-type='layout-study']")).toHaveCount(5);
  await expect(page.locator("section hr")).toHaveCount(0);
  await expect(page.locator("section a[href^='/work/']")).toHaveCount(0);
  for (const article of await items.all()) {
    const preview = article.locator("img");
    await expect(preview).toHaveAttribute("src", /\/showcase\//);
    await expect(article.getByText(/Reference image · Original client artwork to follow|Visual reference · Not client work|Temporary composition · Artwork to follow/)).toBeVisible();

    const layout = await article.evaluate((el) => {
      const title = el.querySelector("h3")!.getBoundingClientRect();
      const image = el.querySelector("img")!.getBoundingClientRect();
      return { titleBottom: title.bottom, imageTop: image.top };
    });
    expect(layout.titleBottom).toBeLessThan(layout.imageTop);
    // Next/Image defers off-screen artwork until it enters the viewport.
    await preview.scrollIntoViewIfNeeded();
    await expect.poll(async () => preview.evaluate((img) =>
      (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0
    ), { timeout: 15000 }).toBe(true);
  }

  // The project grid has generous gutters and whitespace, not cramped cards.
  const spacing = await items.first().evaluate((el) => {
    const grid = el.parentElement!;
    const style = getComputedStyle(grid);
    return {
      rowGap: parseFloat(style.rowGap),
      columnGap: parseFloat(style.columnGap),
      leftInset: el.getBoundingClientRect().left,
    };
  });
  expect(spacing.rowGap).toBeGreaterThanOrEqual(64);
  expect(spacing.columnGap).toBeGreaterThanOrEqual(32);
  expect(spacing.leftInset).toBeGreaterThanOrEqual(24);
});

test("the homepage previews open the matching gallery entry", async ({ page }) => {
  await page.goto("/");
  await page.locator("#selected-work a[href='/projects#synergy']").click();
  await expect(page).toHaveURL(/\/projects#synergy$/);
  await expect(page.locator("#synergy")).toBeVisible();
});

test("all seven uploaded references resolve and the extra gallery slot remains valid", async ({ request }) => {
  for (const name of [
    "promixrs-merchandise", "synergy-monogram", "shelly-apparel",
    "editorial-wordmark", "campaign-branding", "brand-materials",
    "visual-stories",
  ]) {
    const response = await request.get("/showcase/references/" + name + ".avif");
    expect(response.status(), name).toBe(200);
    expect(response.headers()["content-type"]).toContain("image/avif");
    const bytes = await response.body();
    expect(bytes.subarray(4, 12).toString()).toContain("ftypavif");
  }
  const extra = await request.get("/showcase/social.svg");
  expect(extra.status()).toBe(200);
});

test("uploaded reference images map to the correct project categories in both views", async ({ page }) => {
  const expected = [
    ["promixrs", "promixrs-merchandise"],
    ["synergy", "synergy-monogram"],
    ["shelly", "shelly-apparel"],
    ["editorial-exploration", "editorial-wordmark"],
    ["campaign-concepts", "campaign-branding"],
    ["brand-materials", "brand-materials"],
    ["visual-stories", "visual-stories"],
    ["social-stories", "social.svg"],
  ];
  for (const path of ["/", "/projects"]) {
    await page.goto(path);
    for (const [slug, image] of path === "/" ? expected.slice(0, 5) : expected) {
      const tile = page.locator("#" + slug);
      await expect(tile.locator("img")).toHaveAttribute("src", new RegExp(image.replace(".", "\\.")));
    }
  }
  await expect(page.locator("#shelly img")).toHaveAttribute("alt", /ZOE branded T-shirts/);
  await expect(page.locator("#promixrs img")).toHaveAttribute("alt", /OPay-branded bottles/);
  await expect(page.locator("#synergy img")).toHaveAttribute("alt", /geometric three-dimensional monogram/);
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
