import { Client } from "pg";
import { randomBytes, createHash } from "node:crypto";
import { chromium, expect } from "@playwright/test";
export async function check(password) {
  const browser = await chromium.launch({ channel: "chrome" });
  const p = await browser.newPage({ viewport: { width: 1380, height: 930 } });
  p.setDefaultTimeout(25000);
  const url = "http://127.0.0.1:3100/admin";
  const fill = (name, v) => p.fill('[name="' + name + '"]', v);
  const click = (t) => p.getByText(t, { exact: true }).first().click();
  async function login(name, secret) {
    await p.waitForLoadState("networkidle");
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
    await p.waitForSelector("[name=customer]");
    await p.waitForLoadState("networkidle");
    await fill("customer", "Test private");
    await fill("origin", "Dallas");
    await fill("destination", "Toronto");
    for (const [key, value] of Object.entries({
      notifyEmail: "client@example.invalid",
      senderName: "Private Sender",
      senderPhone: "+12125550123",
      senderCountry: "United States",
      senderAddress: "Private Lane 77",
      receiverName: "Private Receiver",
      receiverPhone: "+14165550123",
      receiverCountry: "Canada",
      receiverAddress: "Private Avenue 12",
      declared: "5731",
      currency: "CAD",
      "pkg0.description": "Confidential parts",
      "pkg0.quantity": "2",
      "pkg0.weight": "3.25",
    }))
      await fill(key, value);
    for (const [key, value] of Object.entries({
      type: "Freight",
      mode: "Air",
      service: "Express",
      "pkg0.packaging": "Box",
    }))
      await p.selectOption('[name="' + key + '"]', value);
    await p.getByRole("button", { name: "Add package group" }).click();
    await p.selectOption('[name="pkg1.packaging"]', "Crate");
    await fill("pkg1.description", "Equipment");
    await fill("pkg1.weight", "11");
    await fill("pkg1.length", "30");
    await click("Create shipment");
    await expect(p.locator('main [role="alert"]')).toContainText("dimensions");
    await fill("pkg1.width", "35");
    await fill("pkg1.height", "25");
    await click("Create shipment");
    await expect(p.locator("main")).toContainText("3 pieces · 17.5 kg gross");
    await click("Edit details");
    await expect(p.locator('[name="receiverName"]')).toHaveValue(
      "Private Receiver",
    );
    await p.waitForLoadState("networkidle");
    await fill("pkg1.weight", "12");
    await click("Save changes");
    await expect(p.locator("main")).toContainText("3 pieces · 18.5 kg gross");
    await p.waitForSelector(".charts .event");
    await p.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await p.screenshot({ path: ".next/manifest-mobile.png", fullPage: true });
    await p.setViewportSize({ width: 1380, height: 930 });
    await p.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await p.screenshot({ path: ".next/manifest-desktop.png", fullPage: true });
    await p.setViewportSize({ width: 390, height: 844 });
    await p.selectOption("[name=status]", "In transit");
    await fill("location", "Waco");
    await fill("note", "Customer visible");
    await click("Publish update");
    await expect(p.locator(".charts .event").first()).toContainText("Waco");
    await click("Recent emails · Demo only");
    await expect(
      p.locator("details .event").filter({ hasText: "client@example.invalid" }),
    ).toHaveCount(3);
    const track = await p
      .locator('a:has-text("Open tracking")')
      .evaluate((a) => a.href);
    await click("Packing slip");
    await expect(p.locator("article")).toContainText("Confidential parts");
    await expect(p.locator("article")).not.toContainText("5731");
    await p.pdf({
      path: ".next/packing.pdf",
      format: "A4",
      margin: { top: "15mm", bottom: "15mm", left: "15mm", right: "15mm" },
    });
    await click("Back to shipment");
    await click("Create freight invoice");
    await fill("due", "2031-12-31");
    await fill("charge0", "125.20");
    await fill("charge1", "5.05");
    await click("Issue invoice");
    await expect(p.locator("article")).toContainText("USD 130.25");
    await p.pdf({
      path: ".next/invoice.pdf",
      format: "A4",
      margin: { top: "15mm", bottom: "15mm", left: "15mm", right: "15mm" },
    });
    await p.goto(track);
    await expect(p.locator("body")).toContainText("Customer visible");
    await expect(p.locator("body")).not.toContainText("Test private");
    await expect(p.locator(".public-manifest")).toContainText("18.5 kg");
    await expect(p.locator(".public-manifest")).toContainText("Freight");
    for (const value of [
      "Private Sender",
      "Private Receiver",
      "Private Lane",
      "Confidential parts",
      "declared" + ":" + "5731",
    ])
      expect(await p.content()).not.toContain(value);
    await p.goto(url + "?view=shipments&q=Private+Receiver");
    await expect(p.locator("tbody tr").first()).toBeVisible();
    await p.goto(url + "?view=team");
    const observer = "viewer" + Date.now();
    await fill("username", observer);
    await fill("password", password);
    await click("Add member");
    await p.getByText(observer, { exact: true }).waitFor();
    await p.click(".toggle");
    await p.click('[aria-label="Sign out"]');
    await p.waitForSelector("h1:text('Staff sign in')");
    await p.goto(url);
    await login(observer, password);
    await p.goto(url + "?view=team&new=1");
    await expect(p.locator('[name="origin"],[name="password"]')).toHaveCount(0);

    await p.setViewportSize({ width: 1360, height: 940 });
    await click("My profile");
    await fill("display", "Demo Reviewer");
    await click("Save profile");
    await expect(p.locator(".identity")).toContainText("Demo Reviewer");
    await click("Settings");
    await p.selectOption("[name=size]", "30");
    await click("Save preferences");
    await p.waitForURL("**/admin?view=settings&saved=1");
    await p.reload();
    await expect(p.locator("[name=size]")).toHaveValue("30");
    await expect(p.locator("iframe")).toHaveCount(9);
    await fill("current", password);
    await fill("password", password + "2");
    await fill("confirm", password + "2");
    await click("Change password");
    await p.waitForSelector("h1:text('Staff sign in')");
    await login(observer, password + "2");
    const db = new Client({
      connectionString: "postgres://postgres@127.0.0.1:55439/postgres",
    });
    await db.connect();
    const token = () => randomBytes(32).toString("hex");
    const digest = (v) => createHash("sha256").update(v).digest("hex");
    const reset = token(),
      verify = token();
    try {
      await db.query(
        "UPDATE tracking_staff_users SET pending_email=$1,verify_hash=$2,verify_sent=now() WHERE username=$3",
        [observer + "@example.invalid", digest(verify), observer],
      );
      await p.goto(url + "?account=verify#" + verify);
      await click("Confirm email address");
      await expect(p.locator(".notice").first()).toContainText(
        "Email verified",
      );
      await db.query(
        "UPDATE tracking_staff_users SET reset_hash=$1,reset_sent=now() WHERE username=$2",
        [digest(reset), observer],
      );
    } finally {
      await db.end();
    }
    const resetUrl = url + "?account=reset#" + reset;
    await p.goto(resetUrl);
    await fill("password", password + "3");
    await fill("confirm", password + "3");
    await click("Reset password");
    await p.waitForSelector("h1:text('Staff sign in')");
    await p.goto(resetUrl);
    await fill("password", password + "4");
    await fill("confirm", password + "4");
    await click("Reset password");
    await expect(p.locator("main [role=alert]")).toContainText(
      "invalid or expired",
    );
    await p.goto(url);
    await login(observer, password + "3");
    console.log("Dashboard checks passed");
  } catch (e) {
    console.log(
      (await p.locator("body").innerText()).slice(-600),
      await p.locator(":invalid").evaluateAll((els) => els.map((e) => e.name)),
    );
    throw e;
  } finally {
    await browser.close();
  }
}
