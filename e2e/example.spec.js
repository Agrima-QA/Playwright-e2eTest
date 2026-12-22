// @ts-check
import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test("get started link", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  // Click the get started link.
  await page.getByRole("link", { name: "Get started" }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(
    page.getByRole("heading", { name: "Installation" }),
  ).toBeVisible();
});

test("claude code practice", async ({ page }) => {
  await page.goto("https://www.saucedemo.com");
  await page.locator("input[name = 'user-name']").fill("standard_user");
  await page.locator("input[name='password']").fill("secret_sauce");
  await page.locator("[name = 'login-button']").click();
  const priceElement = page.locator(".inventory_item_price");
  await expect(priceElement).not.toHaveCount(0);
  const prices = (await priceElement.allTextContents()).map((price) => {
    return Number(price.replace("$", ""));
  });
  await page.getByLabel("Sort products").selectOption("lohi");
  const sortedPrices = await priceElement.allTextContents().then((prices) => {
    return prices.map((price) => {
      return Number(price.replace("$", ""));
    });
  });
  expect(sortedPrices).toEqual(prices.sort((a, b) => a - b));
  //add cheapest to cart
  await page.getByText("Add to cart").first().click();
  await expect(page.getByRole("button", { name: /^Cart/ })).toHaveText("1");
  await page.getByRole("button", { name: /^Cart/ }).click();
  const cartItem = await page.locator(".cart_item").locator(priceElement);
  await expect(cartItem).toContainText(sortedPrices[0].toString());
});

/** @param {string} text */
const toNumber = (text) => Number(text.replace("$", ""));
test.only("table validation", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/tables");
  //locate the table
  const table = page.locator("#table1");
  //check the original order of the due column
  const originalDues = (
    await table.locator("tbody>tr>td:nth-child(4)").allTextContents()
  ).map(toNumber);
  const expectedDues = [...originalDues].sort((a, b) => a - b);
  console.log(originalDues, expectedDues);
  //click on due to sort in ascending order
  await table.locator("th:has-text('Due')").click();
  //read values and check if ascending order
  await expect(table.locator("tbody>tr>td:nth-child(4)")).not.toHaveCount(0);
  await expect
    .poll(async () =>
      (await table.locator("tbody>tr>td:nth-child(4)").allTextContents()).map(
        toNumber,
      ),
    )
    .toEqual(expectedDues);
  //click again
  const expectedDescDues = [...originalDues].sort((a, b) => b - a);
  await table.locator("th:has-text('Due')").click();
  //check descending
  await expect(table.locator("tbody>tr>td:nth-child(4)")).not.toHaveCount(0);
  await expect
    .poll(async () =>
      (await table.locator("tbody>tr>td:nth-child(4)").allTextContents()).map(
        toNumber,
      ),
    )
    .toEqual(expectedDescDues);
  //Find the row where Last Name is Smith and print that person's email.
  const smithRow = table
    .getByRole("row")
    .filter({ hasText: "Smith" })
    .locator("td:nth-child(3)");
  await smithRow.waitFor();
  console.log(smithRow.textContent());
  //Click the delete link in the row for Jason Doe (it only removes the link on the page, so just verify the click works).
  const jasonRowDelete = table
    .getByRole("row")
    .filter({ hasText: "Jason" })
    .locator("td:nth-child(6)>a")
    .filter({ hasText: "delete" });
  await jasonRowDelete.click();
  expect(page.url()).toContain("delete");
});
