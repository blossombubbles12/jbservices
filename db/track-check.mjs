import { createHash } from "node:crypto";
import { chromium, expect } from "@playwright/test";

const baseUrl = process.env.TRACKING_TEST_URL || "http://127.0.0.1:3100";
const demoCode = (index) =>
  "JB-" + createHash("md5").update(String(index)).digest("hex").slice(0, 24).toUpperCase();
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1440, height: 950 } });

try {
  await page.goto(baseUrl + "/track");
  await expect(page.getByRole("heading", { name: "Track a Shipment", exact: true })).toBeVisible();
  await page.getByText("Where do I find my tracking number?").click();
  await expect(page.getByText(/It begins with JB-/)).toBeVisible();
  await expect(page.locator(".testimonial-grid li")).toHaveCount(8);
  await expect(page.locator('[aria-label="4 out of 5 stars"]')).toHaveCount(3);
  await page.getByText("Show 5 more reviews").click();
  await expect(page.getByText("Rachelle Gomez", { exact: true })).toBeVisible();
  await page.screenshot({ path: ".next/track-lookup-desktop.png" });

  await page.getByLabel("JB tracking number").fill("invalid");
  await page.getByRole("button", { name: "Track shipment" }).click();
  await expect(page.getByRole("status")).toContainText("Invalid tracking number");
  await page.getByLabel("JB tracking number").fill("JB-000000000000000000000000");
  await page.getByRole("button", { name: "Track shipment" }).click();
  await expect(page.getByRole("status")).toContainText("Shipment not found");

  await page.getByLabel("JB tracking number").fill(demoCode(2).toLowerCase());
  await page.getByRole("button", { name: "Track shipment" }).click();
  await expect(page.locator("#shipment-status")).toHaveText("In transit");
  await expect(page.locator(".track-reference")).toHaveText(demoCode(2));
  await expect(page.getByRole("heading", { name: "Shipment history" })).toBeVisible();
  await expect(page.locator(".track-stages [aria-current=step]")).toHaveText("In transit");
  await page.screenshot({ path: ".next/track-result-desktop.png", fullPage: true });

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.getByRole("heading", { name: "Tracking help" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.screenshot({ path: ".next/track-result-mobile.png", fullPage: true });

  await page.goto(baseUrl + "/track?code=" + demoCode(29));
  await expect(page.locator("#shipment-status")).toHaveText("Exception");
  await expect(page.getByText("Last recorded milestone")).toBeVisible();
  await page.goto(baseUrl + "/track?code=" + demoCode(80));
  await expect(page.locator("#shipment-status")).toHaveText("Delivered");

  await page.goto(baseUrl + "/");
  await expect(page.locator(".testimonial-grid li")).toHaveCount(8);
  await page.goto(baseUrl + "/contact");
  await expect(page.locator(".testimonial-grid li")).toHaveCount(8);
  console.log("Tracking lookup, shipment states, responsive layout and shared reviews passed.");
} finally {
  await browser.close();
}

