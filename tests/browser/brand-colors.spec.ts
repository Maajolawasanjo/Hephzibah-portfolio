import { expect, test } from "@playwright/test";

const original = {
  night: "#32104f",
  purple: "#32104f",
  royal: "#673698",
  lavender: "#aa7ad9",
  lilac: "#efe5fa",
  paper: "#efe5fa",
};

const rgb = (hex: string) => {
  const raw = hex.replace("#", "");
  return `rgb(${[0, 2, 4].map(index => parseInt(raw.slice(index, index + 2), 16)).join(", ")})`;
};

test("dark page keeps every original Hephie brand colour token", async ({ page }) => {
  await page.goto("/");
  const tokens = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    return {
      night: root.getPropertyValue("--brand-night").trim(),
      purple: root.getPropertyValue("--brand-purple").trim(),
      royal: root.getPropertyValue("--brand-royal").trim(),
      lavender: root.getPropertyValue("--brand-lavender").trim(),
      lilac: root.getPropertyValue("--brand-lilac").trim(),
      paper: root.getPropertyValue("--brand-paper").trim(),
      scheme: root.colorScheme,
    };
  });
  expect(tokens).toMatchObject({ ...original, scheme: "dark" });
});

test("homepage uses near-black canvas but actual brand purple panels and royal buttons", async ({ page }) => {
  await page.goto("/");
  const colors = await page.evaluate(() => {
    const style = (selector: string) => {
      const element = document.querySelector(selector);
      if (!element) throw new Error("Missing brand surface: " + selector);
      return getComputedStyle(element);
    };
    return {
      hero: style("#home").backgroundColor,
      selectedWork: style("#selected-work").backgroundColor,
      footer: style("footer.bg-brand-purple").backgroundColor,
      ctaBackground: style("#home a[href='/#selected-work']").backgroundColor,
      ctaText: style("#home a[href='/#selected-work']").color,
      headerCta: style("header a.bg-cta").backgroundColor,
    };
  });
  expect(colors.hero).toBe(rgb(original.night));
  expect(colors.selectedWork).toBe(rgb(original.purple));
  expect(colors.footer).toBe(rgb(original.purple));
  expect(colors.ctaBackground).toBe(rgb(original.royal));
  expect(colors.ctaText).toBe(rgb(original.paper));
  expect(colors.headerCta).toBe(rgb(original.royal));
});

test("About, Projects, Expertise and Contact visibly carry original brand tones", async ({ page }) => {
  await page.goto("/about");
  const about = await page.locator("#about [data-about-biography]").evaluate(el => getComputedStyle(el).backgroundColor);
  expect(about).toBe("rgba(0, 0, 0, 0)");

  await page.goto("/projects");
  const card = page.locator("[data-portfolio-project]").first();
  await expect(card).toBeVisible();
  const cover = await card.locator(":scope > a").first().evaluate(el => getComputedStyle(el).backgroundColor);
  const cardCTA = await card.getByRole("link", { name: /View project/i }).evaluate(el => ({
    background: getComputedStyle(el).backgroundColor,
    text: getComputedStyle(el).color,
  }));
  expect(cover).toBe(rgb("#3a2055"));
  expect(cardCTA.background).toBe(rgb(original.royal));
  expect(cardCTA.text).toBe(rgb(original.paper));

  await page.goto("/expertise");
  const active = page.locator("#expertise-disciplines button[aria-pressed='true']");
  await expect(active).toBeVisible();
  expect(await active.evaluate(el => getComputedStyle(el).backgroundColor)).toBe(rgb(original.royal));

  await page.goto("/contact");
  expect(await page.locator("#contact").evaluate(el => getComputedStyle(el).backgroundColor)).toBe(rgb(original.purple));
});

test("light lilac is the computed writing colour on every primary route", async ({ page }) => {
  for (const route of ["/", "/about", "/projects", "/expertise", "/experience", "/education", "/services", "/contact"]) {
    await page.goto(route);
    const styles = await page.evaluate(() => ({
      text: getComputedStyle(document.body).color,
      heading: getComputedStyle(document.querySelector("main h1")!).color,
      background: getComputedStyle(document.body).backgroundColor,
    }));
    expect(styles.text, route).toBe(rgb(original.lilac));
    expect(styles.heading, route).toBe(rgb(original.lilac));
    expect(styles.background, route).toBe(rgb(original.night));
  }
});

test("every major page section has the same deep-purple canvas", async ({ page }) => {
  for (const route of ["/", "/about", "/projects", "/expertise", "/experience", "/education", "/services", "/contact"]) {
    await page.goto(route);
    const colors = await page.evaluate(() => {
      const main = document.querySelector("main");
      if (!main) throw new Error("Missing main");
      return [document.body, main, ...main.querySelectorAll("section")].map(element => ({
        tag: element.tagName.toLowerCase(),
        id: element.id,
        background: getComputedStyle(element).backgroundColor,
      }));
    });
    for (const item of colors) {
      // Some sections have transparent backgrounds, revealing the same
      // deep purple canvas. No full-bleed alternate colours are allowed.
      expect([rgb(original.purple), "rgba(0, 0, 0, 0)"], route + ": " + item.tag + "#" + item.id).toContain(item.background);
    }
  }
});
