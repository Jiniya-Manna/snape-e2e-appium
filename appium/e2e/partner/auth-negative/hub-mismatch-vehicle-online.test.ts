import { App } from "../../utils/app";
import { partnerLogin } from "../../utils/pages/partnerLogin";
import { PARTNER_SELECTORS } from "../../utils/selectors/partnerAuthSelectors";

jest.setTimeout(240000);

describe("Vehicle and Partner are from different hub and login", function () {
  let app: App;
  let browser: WebdriverIO.Browser;

  beforeAll(async () => {
    app = new App();
    browser = await app.openPartnerApp();
  });

  it("Driver Partner tries to go online with another hub's vehicle", async () => {
    await partnerLogin(
      browser,
      process.env.PARTNER_MOBILE_OF_DIFF_HUB as string
    );
    await browser.pause(5000);
    await browser.$(PARTNER_SELECTORS.statusSwitch).click();
    await browser.pause(5000);

    const alertBody = browser.$(PARTNER_SELECTORS.alertBody);
    expect(await alertBody.getText()).toBe(
      "This Vehicle is not available for This Hub."
    );
    await browser.$(PARTNER_SELECTORS.okAlertButton).click();
  });

  afterAll(async () => {
    await browser.deleteSession();
  });
});
