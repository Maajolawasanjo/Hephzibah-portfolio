import { expect, test } from "@playwright/test";
import { site } from "../../src/config/site";

test("dedicated contact page exposes approved WhatsApp and social links", async ({ page }) => {
  await page.goto("/contact");
  const contact = page.locator("#contact");
  await expect(contact.getByRole("link", { name: "WhatsApp", exact: true })).toHaveAttribute("href", site.contact.whatsappHref);
  await expect(contact.getByRole("link", { name: "LinkedIn", exact: true })).toHaveAttribute("href", site.contact.linkedin);
  await expect(contact.getByRole("link", { name: "Instagram", exact: true })).toHaveAttribute("href", site.contact.instagram);
  await expect(contact.getByRole("heading", { name: /let's create something together/i })).toBeVisible();
  await expect(contact.locator("form")).toHaveCount(1);
});

test("all pages share a small footer, not an entire repeated contact section", async ({ page }) => {
  for (const path of ["/", "/about", "/experience", "/projects", "/education"]) {
    await page.goto(path);
    const footer = page.locator("footer");
    await expect(footer.getByText("Hephie Creatives", { exact: true })).toBeVisible();
    await expect(footer.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");
    await expect(footer.locator("#contact")).toHaveCount(0);
  }
});