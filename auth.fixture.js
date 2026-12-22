import { test as base, request } from "@playwright/test";

let token;

export const test = base.extend({
  page: async ({ page }, use) => {
    if (!token) {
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
    }

    await page.addInitScript((value) => {
      window.localStorage.setItem("token", value);
    }, token);

    await page.goto("www.abc.com");
    await use(page);
  },
});
