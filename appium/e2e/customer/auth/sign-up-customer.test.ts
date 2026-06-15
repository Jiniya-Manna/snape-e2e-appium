import { App } from "../../utils/app";
import { CustomerSignupPage } from "../../utils/pages/customerSignup";

jest.setTimeout(120000);

describe("Customer Signup", function () {
  let app: App;
  let browser: WebdriverIO.Browser;
  let signupPage: CustomerSignupPage;

  beforeAll(async () => {
    app = new App();
    browser = await app.openCustomerApp();
    signupPage = new CustomerSignupPage(browser);
  });

  it("Sign up with a new customer", async () => {
    await signupPage.signupNewCustomer();
  });

  afterAll(async () => {
    await browser.deleteSession();
  });
});
