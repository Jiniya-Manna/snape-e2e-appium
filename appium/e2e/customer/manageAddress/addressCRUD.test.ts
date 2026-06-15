import { App } from "../../utils/app";
import { customerLogin } from "../../utils/pages/customerLogin";
import { ManageAddressPage } from "../../utils/pages/manageAddress";

jest.setTimeout(120000);

describe("Address CRUD Flow", function () {
  let app: App;
  let browser: WebdriverIO.Browser;

  beforeAll(async () => {
    app = new App();
    browser = await app.openCustomerApp();
    await browser.pause(5000); // Wait for 5 seconds before proceeding
  });

  it("Existing customer login", async () => {
    const locationText = await customerLogin(
      browser,
      process.env.CUSTOMER_MOBILE_NUMBER as string
    );
    expect(locationText).toBe("Kolkata");
  });

  it("Add favorite place", async () => {
    await ManageAddressPage.addNewAddress(browser);
  });

  it("Delete the added favorite place", async () => {
    await ManageAddressPage.deleteAddress(browser);
    await browser.deleteSession();
  });
});
