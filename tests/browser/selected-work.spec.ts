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
  await expect(section.getByText(/^\(0[1-5]\)$/)).toHaveCount(0);
  await expect(section.locator("hr")).toHaveCount(0);
  await expect(section.locator("a[href^='/work/']")).toHaveCount(0);
  await expect(page.locator("#more-work")).toHaveCount(0);
});

test("full project gallery has seven supplied images and no empty placeholder", async ({ page }) => {
  await page.goto("/projects");
  await expect(page.getByRole("heading", { level: 1, name: "project gallery." })).toBeVisible();
  const items = page.locator("section article");
  await expect(items).toHaveCount(7);
  await expect(page.locator("[data-showcase-type='verified-client']")).toHaveCount(3);
  await expect(page.locator("[data-showcase-type='layout-study']")).toHaveCount(4);
  await expect(page.locator("section hr")).toHaveCount(0);
  await expect(page.locator("section a[href^='/work/']")).toHaveCount(0);
  for (const article of await items.all()) {
    const preview = article.locator("img");
    await expect(preview).toHaveAttribute("src", /\/showcase\//);
    await expect(article.getByText(/Reference image · Original client artwork to follow|Visual reference · Not client work|Temporary composition · Artwork to follow/)).toBeVisible();

    const overlay = article.locator("[data-project-overlay]");
    await preview.scrollIntoViewIfNeeded();
    await page.mouse.move(0, 0);
    if (await page.evaluate(() => matchMedia("(hover: hover) and (pointer: fine)").matches)) {
      await expect(overlay).toHaveCSS("opacity", "0");
      await preview.hover();
      await expect(overlay).toHaveCSS("opacity", "1");
    } else {
      await expect(overlay).toHaveCSS("opacity", "1");
    }
    await expect(article.getByText(/^\(0[1-7]\)$/)).toHaveCount(0);
    // Next/Image defers off-screen artwork until it enters the viewport.
    await preview.scrollIntoViewIfNeeded();
    await expect.poll(async () => preview.evaluate((img) =>
      (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0
    ), { timeout: 15000 }).toBe(true);
  }

  // The project grid has generous gutters and whitespace, not cramped cards.
  const spacing = await items.first().evaluate((el) => {
    const grid = el.closest("section")!.querySelector("[data-gallery-grid]")!;
    const style = getComputedStyle(grid);
    return {
      rowGap: parseFloat(style.rowGap),
      columnGap: parseFloat(style.columnGap),
      leftInset: el.getBoundingClientRect().left,
    };
  });
  expect(spacing.rowGap).toBeGreaterThanOrEqual(36);
  expect(spacing.columnGap).toBeGreaterThanOrEqual(12);
  expect(spacing.leftInset).toBeGreaterThanOrEqual(24);
  await expect(page.locator("#social-stories")).toHaveCount(0);
});

test("desktop project gallery is a filled asymmetric three-row mosaic", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/projects");
  const tileGeometry = await page.locator("[data-gallery-grid] > div").evaluateAll((nodes) =>
    nodes.map((node) => {
      const rect = node.getBoundingClientRect();
      const media = node.querySelector("img")!;
      const mediaRect = media.getBoundingClientRect();
      return {
        top: rect.top,
        width: rect.width,
        imageWidth: mediaRect.width,
        imageHeight: mediaRect.height,
        objectFit: getComputedStyle(media).objectFit,
      };
    })
  );
  expect(tileGeometry).toHaveLength(7);
  const near = (a: number, b: number) => Math.abs(a - b) < 2;
  expect(near(tileGeometry[0].top, tileGeometry[1].top)).toBe(true);
  expect(near(tileGeometry[2].top, tileGeometry[3].top)).toBe(true);
  expect(near(tileGeometry[3].top, tileGeometry[4].top)).toBe(true);
  expect(near(tileGeometry[5].top, tileGeometry[6].top)).toBe(true);
  expect(tileGeometry[1].width).toBeGreaterThan(tileGeometry[0].width);
  expect(tileGeometry[0].width).toBeGreaterThan(tileGeometry[2].width);
  expect(tileGeometry[6].width).toBeGreaterThan(tileGeometry[5].width);
  for (const tile of tileGeometry) {
    expect(tile.objectFit).toBe("cover");
    expect(tile.imageWidth).toBeGreaterThan(200);
    expect(tile.imageHeight).toBeGreaterThan(200);
  }
});

test("the homepage previews open the matching gallery entry", async ({ page }) => {
  await page.goto("/");
  await page.locator("#selected-work a[href='/projects#synergy']").click();
  await expect(page).toHaveURL(/\/projects#synergy$/);
  await expect(page.locator("#synergy")).toBeVisible();
});

test("all seven uploaded references resolve without an empty gallery slot", async ({ request }) => {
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
