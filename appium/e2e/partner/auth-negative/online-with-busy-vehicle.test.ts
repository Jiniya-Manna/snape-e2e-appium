import { App } from "../../utils/app";
import { partnerLogin } from "../../utils/pages/partnerLogin";
import { PARTNER_SELECTORS } from "../../utils/selectors/partnerAuthSelectors";

jest.setTimeout(240000);

describe("Partner online using busy vehicle", function () {
  let app: App;
  let browser: WebdriverIO.Browser;

  beforeAll(async () => {
    app = new App();
    browser = await app.openPartnerApp();
  });

  it("Driver Partner goes online using already online vehicle", async () => {
    await partnerLogin(browser, process.env.BUSY_PARTNER_MOBILE_NO as string);
    await browser.pause(5000);
    await browser.$(PARTNER_SELECTORS.statusSwitch).click();
    await browser.pause(5000);

    const alertBody = browser.$(PARTNER_SELECTORS.alertBody);
    expect(await alertBody.getText()).toBe(
      "Vehicle is not available. Try with another Vehicle."
    );
    await browser.$(PARTNER_SELECTORS.okAlertButton).click();
  });
});
