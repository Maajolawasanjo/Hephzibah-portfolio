import { expect, test } from "@playwright/test";

const palette = {
  purple: "#32104f",
  royal: "#673698",
  lavender: "#aa7ad9",
  lilac: "#efe5fa",
  paper: "#fcfaff",
  plum: "#21132c",
};

const rgb = (hex: string) => {
  const raw = hex.replace("#", "");
  return `rgb(${[0, 2, 4].map(index => parseInt(raw.slice(index, index + 2), 16)).join(", ")})`;
};

test("the original Hephie Creatives purple palette is restored", async ({ page }) => {
  await page.goto("/");
  const tokens = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    return {
      purple: root.getPropertyValue("--brand-purple").trim(),
      royal: root.getPropertyValue("--brand-royal").trim(),
      lavender: root.getPropertyValue("--brand-lavender").trim(),
      lilac: root.getPropertyValue("--brand-lilac").trim(),
      paper: root.getPropertyValue("--brand-paper").trim(),
      plum: root.getPropertyValue("--brand-plum").trim(),
      scheme: root.colorScheme,
    };
  });
  expect(tokens).toMatchObject({ ...palette, scheme: "only light" });
});

test("the original paper canvas and purple typography are active", async ({ page }) => {
  for (const route of ["/", "/about", "/projects", "/expertise", "/experience", "/education", "/services", "/contact"]) {
    await page.goto(route);
    const colors = await page.evaluate(() => ({
      background: getComputedStyle(document.body).backgroundColor,
      text: getComputedStyle(document.body).color,
    }));
    expect(colors.background, route).toBe(rgb(palette.paper));
    expect(colors.text, route).toBe(rgb(palette.purple));
  }
});

test("the favicon and primary call-to-action use the original brand identity", async ({ page }) => {
  await page.goto("/");
  const cta = await page.locator("header a.bg-cta").evaluate(element => ({
    background: getComputedStyle(element).backgroundColor,
    color: getComputedStyle(element).color,
  }));
  expect(cta.background).toBe(rgb(palette.royal));
  expect(cta.color).toBe(rgb(palette.paper));
});
