import { test, expect } from "@playwright/test";

test("alerts", { tags: ["@smoke"] }, async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com");
  await page.locator('a[href="/javascript_alerts"]').click();
  await expect(page).toHaveURL(
    "https://the-internet.herokuapp.com/javascript_alerts",
  );
  page.on("dialog", async (dialog) => {
    console.log(dialog.message());
    if (dialog.type() === "prompt") {
      await dialog.accept("Hello");
    } else {
      await dialog.accept();
    }
  });

  //click on JS Alert
  await page.locator('button[onclick="jsAlert()"]').click();
  await page.locator('button[onclick="jsConfirm()"]').click();
  await page.locator('button[onclick="jsPrompt()"]').click();
  await expect(page.locator("#result")).toContainText(/Hello/);
  await page.goBack();
  await page.locator('a[href="/dynamic_loading"]').click();
  await page.locator('a[href="/dynamic_loading/2"]').click();
  await page.getByRole("button", { name: "Start" }).click();
  await expect(page.getByText("Hello World!")).toBeVisible();
});
