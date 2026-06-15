import { App } from "../utils/app";

jest.setTimeout(120000);

describe("Open Fandemonium", function () {
  let app: App;
  let browser: WebdriverIO.Browser;

  beforeAll(async () => {
    app = new App();
    browser = await app.openPartnerApp();
    
  });

  it("Existing customer login and logout", async () => {
    console.log("Fandemonium app opened successfully");
    await browser
      .$(`//android.widget.EditText[@content-desc="email"]`)
      .setValue("jiniya+1@team214166.testinator.com");
    //   await browser.$(`//android.widget.EditText[@content-desc="password"]`).setValue("Test@123");
    await browser.$(`//android.widget.TextView[@text="Login"]`).click();
  });
});
