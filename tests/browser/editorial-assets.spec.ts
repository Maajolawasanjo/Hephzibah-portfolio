import { expect, test } from "@playwright/test";

const assets = ["brand-identity", "logo-design", "photography", "photoshop", "illustrator", "pixellab"] as const;

test("all six supplied assets remain available as WebP resources", async ({ request }) => {
  for (const asset of assets) {
    const response = await request.get("/editorial/" + asset + ".webp");
    expect(response.status(), "asset " + asset).toBe(200);
    expect(response.headers()["content-type"]).toContain("image/webp");
  }
});

test("home retains its real artwork previews and does not duplicate expertise tools", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#home").getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator("#selected-work article")).toHaveCount(5);
  await expect(page.locator("#toolkit")).toHaveCount(0);
  await page.goto("/expertise");
  await expect(page.locator("#toolkit li")).toHaveCount(3);
});

test("each major category is scoped to its own destination", async ({ page }) => {
  for (const [route, id] of [["/about", "about"], ["/experience", "experience"], ["/education", "education"], ["/services", "process"], ["/contact", "contact"]] as const) {
    await page.goto(route);
    await expect(page.locator("section#" + id)).toHaveCount(1);
  }
});