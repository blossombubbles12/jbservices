import { chromium, expect } from "@playwright/test";
export async function check(password) {
  const browser = await chromium.launch({ channel: "chrome" });
  const p = await browser.newPage({ viewport: { width: 1380, height: 930 } });
  p.setDefaultTimeout(25000);
  const url = "http://127.0.0.1:3100/admin";
  const fill = (name, v) => p.fill('[name="' + name + '"]', v);
  const click = (t) => p.getByText(t, { exact: true }).first().click();
  async function login(name, secret) {
    await fill("username", name);
    await fill("password", secret);
    await click("Sign in");
    await p.waitForSelector("h1:text('Overview')");
  }
  try {
    await p.goto(url, { timeout: 60000 });
    await login("demo", password);
    await p.waitForSelector("tbody tr");
    await p.screenshot({ path: ".next/desktop.png" });
    await p.setViewportSize({ width: 390, height: 844 });
    await p.screenshot({ path: ".next/mobile.png", fullPage: true });
    await click("New shipment");
    await fill("customer", "Test private");
    await fill("origin", "Dallas");
    await fill("destination", "Austin");
    await click("Create shipment");
    await p.selectOption("select", "In transit");
    await fill("location", "Waco");
    await fill("note", "Customer visible");
    await click("Publish update");
    await expect(p.locator(".event").first()).toContainText("Waco");
    await p.goto(
      await p.locator('a:has-text("Open tracking")').evaluate((a) => a.href),
    );
    await expect(p.locator("body")).toContainText("Customer visible");
    await expect(p.locator("body")).not.toContainText("Test private");
    await p.goto(url + "?view=team");
    await fill("username", "observer");
    await fill("password", password);
    await click("Add member");
    await p.waitForSelector("b:text('observer')");
    await p.click(".toggle");
    await p.click('[aria-label="Sign out"]');
    await p.waitForSelector("h1:text('Staff sign in')");
    await p.goto(url);
    await login("observer", password);
    await p.goto(url + "?view=team&new=1");
    await expect(p.locator('[name="origin"],[name="password"]')).toHaveCount(0);
    console.log("Dashboard checks passed");
  } catch (e) {
    console.log((await p.locator("body").innerText()).slice(0, 350));
    throw e;
  } finally {
    await browser.close();
  }
}
