import { test, expect, request } from "@playwright/test";

let token;
//login using API
test.beforeAll(async () => {
  //you can wither create the new context of request or directly call the method.
  const apiContext = await request.newContext();
  const response = await apiContext.post("/login", {
    data: {
      username: "agrima",
      password: "xyz",
    },
  });
  //validate response is success
  expect(await response.ok()).toBeTruthy;
  //get json body
  const jsonResponse = await response.json();
  token = await jsonResponse.token;
});

//if your app has local storage as authorization then. in page inject token so everytest case page will already have token injected no need to login again.

test.beforeEach("login via api using local storage", async ({ page }) => {
  await page.addInitScript((value) => {
    window.localStorage.setItem("token", value);
  }, token);
  await page.goto("www.abc.com");
});

test("TC1 with custom fixture", async ({ page }) => {});

test("TC2 with custom fixture", async ({ page }) => {});

//apart from using beforeAll. use custom fixture for token.

//import {test} from './auth.fixture'
test("TC1", async ({ page }) => {});

test("TC2", async ({ page }) => {});
