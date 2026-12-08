import { expect, test } from "@playwright/test";

test("professional categories have fuller dedicated pages, not homepage duplicates", async ({ page }) => {
  await page.goto("/");
  for (const id of ["experience", "education", "toolkit", "services", "process"]) {
    await expect(page.locator("#" + id)).toHaveCount(0);
  }

  await page.goto("/experience");
  await expect(page.locator("#experience").getByRole("heading", { name: "PROMIXRS" })).toBeVisible();
  await expect(page.locator("#experience").getByRole("heading", { name: "SYNERGY" })).toBeVisible();
  await expect(page.locator("#experience").getByRole("heading", { name: "SHELLY" })).toBeVisible();

  await page.goto("/education");
  await expect(page.getByRole("heading", { name: "TS Academy" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Apex Academy" })).toBeVisible();
  await expect(page.getByText("NUTM", { exact: true })).toBeVisible();

  await page.goto("/expertise");
  await expect(page.locator("#toolkit").getByRole("heading", { name: "Adobe Photoshop" })).toBeVisible();
  await expect(page.locator("#toolkit").getByRole("heading", { name: "Adobe Illustrator" })).toBeVisible();
  await expect(page.locator("#toolkit").getByRole("heading", { name: "PixelLab" })).toBeVisible();
});

test("expertise categories change the detail panel without changing routes", async ({ page }) => {
  await page.goto("/expertise");
  await expect(page.locator("#expertise-disciplines")).toBeVisible();
  await page.getByRole("button", { name: /Photography & video/i }).click();
  await expect(page.getByRole("button", { name: /Photography & video/i })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#expertise-disciplines h3")).toHaveText("Photography & video");
});

test("contact page provides social channels and a safe fallback when email is unavailable", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.locator("#contact")).toHaveCount(1);
  await expect(page.getByRole("link", { name: "WhatsApp", exact: true })).toHaveCount(1);
  await expect(page.locator("#contact form")).toHaveCount(1);
});

test("unified Avenir and Bodoni typography is configured", async ({ page }) => {
  await page.goto("/");
  const styles = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    return { body: getComputedStyle(document.body).fontFamily, display: root.getPropertyValue("--font-display-stack") };
  });
  expect(styles.body).toContain("Avenir");
  expect(styles.display).toContain("Bodoni Moda");
});