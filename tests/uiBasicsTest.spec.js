import { test, expect, request } from "@playwright/test";
let token;
test.beforeAll(async () => {
  const apirequest = request.newContext();
  const apiResponse = (await apirequest).post(
    "https://rahulshettyacademy.com/loginpagePractise/login",
    { data: { username: "agrima", password: "xyz" } },
  );
  expect((await apiResponse).ok).toBeTruthy();
  //grab jsonbody
  const jsonResponse = (await apiResponse).json();
  token = jsonResponse.token;
});

test("navigate to myntra page", async ({ browser }) => {
  const brow = await browser.newContext(); //neContext will open new fresh broswer without using any cookies .
  const page = await brow.newPage();
  //above 2 lines can be avoided as playwright says this part i can do. if u need to use cookies or customize it then use above 2 lines.and to avoid these line simple use page fixture in function argument.
  await page.goto("https://www.myntra.com");
  //on clicking some new page opens so before clicking add below
  //  const page2 = brow.waitForEvent("page");
  // await page.locator(".btn").click();
  //the prblm is before clicking how the event new page will happen? so both clicking and wait should be simultaneously
  const [page2] = Promise.all([
    brow.waitForEvent("page"),
    await page.locator(".btn").click(),
  ]);
}); //the execution will come out only when all promises are resolved. so first the promise is pending and then execution will go to click op and then waitforevent will be resolved.

test.skip("navigate to web ", async ({ browser, page }) => {
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const pageTitle = await page.title();
  await expect(page).toHaveTitle(pageTitle);
  await page.locator("#username").fill("rahulshettyacademy");
  await page.locator("#password").fill("Learning@830$3mK2");
  await page.locator("#usertype[value='user']").click();
  await page.locator("#okayBtn").click();
  await page.locator("#terms").check();
  await page.locator("#signInBtn").click();
  await page.waitForLoadState("networkidle");
  const text = await page.locator(".card-title a").nth(0).textContent();
  await expect(text).toContain("iphone");
  page.getByRole("button", (name = "submit")).filter({ hasText: "submit now" });
  //alert
  page.on("dialog", (dialog) => dialog.accept()); //or dialog.dismiss and this is telling playwright whenever alert comes accept it
});

test("API Testing web ", async ({ browser, page }) => {
  //take this token and pass in storagesession to skip login
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await page.addInitScript((value) => {
    window.localStorage.setItem("token", value);
  }, token);
});

//use token as authorization and create order using api
test("create order using api", async ({ page }) => {
  const createOrderResponse = (await apirequest).post("/create-order", {
    data: {
      //add body
    },
    header: {
      Authorization: token,
    },
  });
  expect((await createOrderResponse).ok()).toBeTruthy;
  const jsonRes = (await createOrderResponse).json();
  const orderId = jsonRes.id;
});
