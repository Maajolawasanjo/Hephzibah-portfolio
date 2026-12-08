import { expect, test } from "@playwright/test";

const routes = ["/", "/about", "/projects", "/expertise", "/experience", "/education", "/services", "/contact"];

function brightness(color: string) {
  const values = color.match(/[\d.]+/g)?.slice(0, 3).map(Number) ?? [255, 255, 255];
  return values[0] * 0.2126 + values[1] * 0.7152 + values[2] * 0.0722;
}

for (const route of routes) {
  test("dark-purple canvas and readable heading on " + route, async ({ page }) => {
    await page.goto(route);
    const styles = await page.evaluate(() => {
      const header = document.querySelector("header.bg-brand-cream")!;
      const hero = document.querySelector("main h1")!;
      const base = getComputedStyle(document.body);
      return {
        scheme: getComputedStyle(document.documentElement).colorScheme,
        bodyBackground: base.backgroundColor,
        bodyText: base.color,
        headerBackground: getComputedStyle(header).backgroundColor,
        headerText: getComputedStyle(header).color,
        headingColor: getComputedStyle(hero).color,
      };
    });
    expect(styles.scheme).toContain("dark");
    expect(brightness(styles.bodyBackground)).toBeLessThan(65);
    expect(brightness(styles.headerBackground)).toBeLessThan(65);
    expect(brightness(styles.bodyText)).toBeGreaterThan(175);
    expect(brightness(styles.headerText)).toBeGreaterThan(175);
    expect(brightness(styles.headingColor)).toBeGreaterThan(175);
  });
}

test("project cards and search input use dark surfaces", async ({ page }) => {
  await page.goto("/projects");
  const card = page.locator("[data-portfolio-project]").first();
  const background = await card.evaluate(element => getComputedStyle(element).backgroundColor);
  expect(brightness(background)).toBeLessThan(80);

  await page.getByRole("button", { name: "Search projects" }).click();
  const search = page.getByRole("searchbox", { name: /Search by name/i });
  const colors = await search.evaluate(element => ({
    background: getComputedStyle(element).backgroundColor,
    text: getComputedStyle(element).color,
  }));
  expect(brightness(colors.background)).toBeLessThan(85);
  expect(brightness(colors.text)).toBeGreaterThan(175);
});

test("hero preserves moving dots in the new dark theme", async ({ page }) => {
  await page.goto("/");
  const home = page.locator("#home");
  await expect(home.locator("canvas")).toHaveCount(1);
  const styles = await home.evaluate(element => ({
    background: getComputedStyle(element).backgroundColor,
    text: getComputedStyle(element).color,
  }));
  expect(brightness(styles.background)).toBeLessThan(65);
  expect(brightness(styles.text)).toBeGreaterThan(175);
});
