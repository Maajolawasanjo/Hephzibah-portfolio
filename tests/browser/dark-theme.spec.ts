import { expect, test } from "@playwright/test";

test("the site does not force a dark browser colour scheme", async ({ page }) => {
  for (const route of ["/", "/about", "/projects", "/expertise", "/experience", "/education", "/services", "/contact"]) {
    await page.goto(route);
    const scheme = await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme);
    expect(scheme, route).toBe("only light");
  }
});
