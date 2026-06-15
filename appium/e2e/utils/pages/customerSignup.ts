import { Browser } from "webdriverio";
import { CUSTOMER_SELECTORS } from "../selectors/customerAuthSelectors";
import { faker } from "@faker-js/faker";

export class CustomerSignupPage {
  private browser: Browser;

  constructor(browser: Browser) {
    this.browser = browser;
  }

  async signupNewCustomer() {
    const mobileNumber = `600${faker.number.int({
      min: 1000000,
      max: 9999999,
    })}`;
    const firstName = `QA-${faker.person.firstName()}`;
    const lastName = faker.person.lastName();
    const email = faker.internet.email();

    expect(
      await this.browser
        .$(CUSTOMER_SELECTORS.loginScreenText)
        .waitForDisplayed({ timeout: 10000 })
    ).toBeTruthy();
    await this.browser.$(CUSTOMER_SELECTORS.mobileInput).setValue(mobileNumber);
    await this.browser.$(CUSTOMER_SELECTORS.continueButton).click();
    expect(
      await this.browser
        .$(CUSTOMER_SELECTORS.joinUsText)
        .waitForDisplayed({ timeout: 5000 })
    ).toBeTruthy();
    await this.browser.$(CUSTOMER_SELECTORS.firstNameField).waitForDisplayed({
      timeout: 5000,
    });
    await this.browser.$(CUSTOMER_SELECTORS.firstNameField).setValue(firstName);
    await this.browser.$(CUSTOMER_SELECTORS.lastNameField).setValue(lastName);
    await this.browser.$(CUSTOMER_SELECTORS.emailField).setValue(email);

    await this.browser.pause(2000);
    await this.browser.$(CUSTOMER_SELECTORS.continueButton).click();

    await this.browser.pause(2000);
    // for (let i = 1; i <= 6; i++) {
    //   await this.browser.$(CUSTOMER_SELECTORS.otpInput(i)).setValue("1");
    // }

    await Promise.all(
      Array.from({ length: 6 }, async (_, i) => {
        const el = await this.browser.$(CUSTOMER_SELECTORS.otpInput(i + 1));
        await el.waitForDisplayed({ timeout: 5000 });
        await el.setValue("1");
      })
    );

    await this.browser
      .$(CUSTOMER_SELECTORS.locationText)
      .waitForDisplayed({ timeout: 50000 });

    const location = this.browser.$(CUSTOMER_SELECTORS.locationText);
    expect(await location.getText()).toBe("Kolkata");
  }
}
