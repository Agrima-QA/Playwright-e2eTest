import { test } from "@playwright/test";

test("login via UI and storeSession", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("#password").fill("Learning@830$3mK2");
  await page.locator("#usertype[value='user']").click();
  await page.locator("#okayBtn").click();
  await page.locator("#terms").check();
  await page.locator("#signInBtn").click();
  await context.storageState({ path: "auth.json" });
  await context.close();
});
