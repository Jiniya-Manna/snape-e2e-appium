import { App } from "../../utils/app";
import { partnerLogin } from "../../utils/pages/partnerLogin";
import { PARTNER_SELECTORS } from "../../utils/selectors/partnerAuthSelectors";

jest.setTimeout(240000);

describe("Partner offline using different vehicle test Flow", function () {
  let app: App;
  let browser: WebdriverIO.Browser;

  beforeAll(async () => {
    app = new App();
    browser = await app.openPartnerApp();
  });

  it("Driver Partner offline using another vehicle ", async () => {
    await partnerLogin(browser, process.env.PARTNER_MOBILE_NUMBER as string);
    await browser.pause(5000);
    await browser.$(PARTNER_SELECTORS.statusSwitch).click();
    await browser.pause(5000);

    const alertBody = browser.$(PARTNER_SELECTORS.alertBody);
    expect(await alertBody.getText()).toBe(
      "Please scan the correct vehicle QR to go offline."
    );
    await browser.$(PARTNER_SELECTORS.okAlertButton).click();
  });
});
