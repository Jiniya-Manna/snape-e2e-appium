import { App } from "../../utils/app";
import { partnerLogin } from "../../utils/pages/partnerLogin";

jest.setTimeout(120000);

describe("Partner Signin", function () {
  let app: App;
  let browser: WebdriverIO.Browser;

  beforeAll(async () => {
    app = new App();
    browser = await app.openPartnerApp();
  });

  it("Existing partner login using mobile number", async () => {
    const statusText = await partnerLogin(browser, process.env.PARTNER_MOBILE_NUMBER as string);
    expect(statusText).toMatch(/Online|Offline/);
  });
});
