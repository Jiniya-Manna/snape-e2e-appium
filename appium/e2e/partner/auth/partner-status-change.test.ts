import { App } from "../../utils/app";
import { partnerLogin } from "../../utils/pages/partnerLogin";
import { toggleAndAssertStatus } from "../../utils/pages/partnerStatus";

jest.setTimeout(240000);

describe("Partner's Status Change Flow", function () {
  let app: App;
  let browser: WebdriverIO.Browser;

  beforeAll(async () => {
    app = new App();
    browser = await app.openPartnerApp();
  });

  it("Driver Partner goes online/offline", async () => {
    await partnerLogin(
      browser,
      process.env.PARTNER_MOBILE_TO_CHANGE_STATUS as string
    );
    await toggleAndAssertStatus(browser);
  });

  afterAll(async () => {
    await browser.deleteSession();
  });
});
