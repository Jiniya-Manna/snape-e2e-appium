import { App } from "../../utils/app";
import {
  partnerSignup,
  getGeneratedMobileNumber,
} from "../../utils/pages/partnerSignup";
import { remote } from "webdriverio";
import { approveDriverPartner } from "../../utils/pages/approvePartner";
import { partnerLogin } from "../../utils/pages/partnerLogin";
import { SUPER_ADMIN_SELECTORS } from "../../utils/selectors/superAdminSelectors";

jest.setTimeout(600000);

describe("Driver Partner Sign-Up Flow", function () {
  let app: App;
  let browser: WebdriverIO.Browser;
  let driver: WebdriverIO.Browser;

  beforeAll(async () => {
    app = new App();
    browser = await app.openPartnerApp();
    driver = await remote({
      capabilities: {
        browserName: "chrome",
      },
      logLevel: "error",
    });
  });

  it("Sign up with a new partner", async () => {
    await partnerSignup(browser);
  });

  it("Login to Super Admin", async function () {
    await driver.url(process.env.SUPER_ADMIN_URL as string);
    await driver.$(SUPER_ADMIN_SELECTORS.emailField).waitForDisplayed({
      timeout: 5000,
    });
    await driver
      .$(SUPER_ADMIN_SELECTORS.emailField)
      .setValue(process.env.SUPER_ADMIN_EMAIL as string);
    await driver
      .$(SUPER_ADMIN_SELECTORS.passwordField)
      .setValue(process.env.SUPER_ADMIN_PASSWORD as string);
    await driver.$(SUPER_ADMIN_SELECTORS.loginButton).click();
    await driver
      .$(SUPER_ADMIN_SELECTORS.headerText)
      .waitForDisplayed();
    const dashBoardHeader = await driver
      .$(SUPER_ADMIN_SELECTORS.headerText)
      .getText();
    console.log("Header Text: ", dashBoardHeader);
    expect(dashBoardHeader).toBe("RIDE ANALYTICS REPORTS");
  });

  it("Approve the partner from the Super Admin and logout", async function () {
    await approveDriverPartner(driver);
    await driver.$(SUPER_ADMIN_SELECTORS.profileButton).click();
    await driver
      .$(SUPER_ADMIN_SELECTORS.logoutButton)
      .waitForDisplayed({ timeout: 5000 });
    await driver.pause(2000);
    await driver.$(SUPER_ADMIN_SELECTORS.logoutButton).click();
    await driver.$(SUPER_ADMIN_SELECTORS.emailField).waitForDisplayed({
      timeout: 5000,
    });
  });

  it("Login with the new partner", async function () {
    const newPartnerMobileNo = getGeneratedMobileNumber();
    const statusText = await partnerLogin(browser, newPartnerMobileNo);
    expect(statusText).toMatch(/Online|Offline/);
  });

  afterAll(async () => {
    await browser.deleteSession();
    await driver.deleteSession();
  });
});
