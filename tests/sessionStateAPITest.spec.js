import { test, expect } from "@playwright/test";

let webContext;
test.beforeAll("login via UI and storeSession", async ({ browser }) => {
  const context = await browser.newContext();
  const page = (await context).newPage();
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("#password").fill("Learning@830$3mK2");
  await page.locator("#usertype[value='user']").click();
  await page.locator("#okayBtn").click();
  await page.locator("#terms").check();
  await page.locator("#signInBtn").click();
  await context.setStorageState({ path: "auth.json" });
  //now create new browsercontext to inject session
  webContext = await browser.newContext({ storageState: "auth.json" });
});

test("TC1 with saved session", async () => {
  const page = webContext.newPage();
  page.goto("");
});

test("TC2 with saved session", async () => {
  const page = webContext.newPage();
  page.goto("");
});

//or we can create auth.setup.js file and in config fine under use, we can setup the storageState to take data from 'auth.json'

//simply

test("TC1", async () => {
  const page = webContext.newPage();
  page.goto("");
});

test("TC2", async () => {
  const page = webContext.newPage();
  page.goto("");
  const res = await page.waitForResponse("www.abc.com");
  page.getByText("submit").click();
  const response = await res;
  expect(response.ok()).toBeTruthy();
});
