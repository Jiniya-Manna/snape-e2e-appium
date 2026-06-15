import { App } from "../../utils/app";
import { customerLogin } from "../../utils/pages/customerLogin";
import { customerLogout } from "../../utils/pages/customerLogout";

jest.setTimeout(120000);

describe("Customer SignIn and SignOut Flow", function () {
  let app: App;
  let browser: WebdriverIO.Browser;

  beforeAll(async () => {
    app = new App();
    browser = await app.openCustomerApp();
  });

  it("Existing customer login and logout", async () => {
    const locationText = await customerLogin(browser, process.env.CUSTOMER_MOBILE_NUMBER as string);
    expect(locationText).toBe("Kolkata");
    await customerLogout(browser);
    await browser.deleteSession();
  });
});
