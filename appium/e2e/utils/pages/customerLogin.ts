import { Browser } from "webdriverio";
import { CUSTOMER_SELECTORS } from "../selectors/customerAuthSelectors";

export async function customerLogin(browser: Browser, mobileNumber: string) {
  await browser
    .$(CUSTOMER_SELECTORS.mobileInput)
    .waitForDisplayed({ timeout: 50000 });
  await browser.$(CUSTOMER_SELECTORS.mobileInput).setValue(mobileNumber);
  await browser.$(CUSTOMER_SELECTORS.loginButton).click();
  await browser.pause(1000);

  // Enter OTP (Assuming it’s 6 digits, all "1"s)
  // for (let i = 1; i <= 6; i++) {
  //   const otpInput = CUSTOMER_SELECTORS.otpInput(i);s
  //   await browser.$(otpInput).waitForDisplayed({ timeout: 10000 });
  //   await browser.$(otpInput).setValue("1");
  // }

  await Promise.all(
    Array.from({ length: 6 }, async (_, i) => {
      const el = await browser.$(CUSTOMER_SELECTORS.otpInput(i + 1));
      await el.waitForDisplayed({ timeout: 5000 });
      await el.setValue("1");
    })
  );

  await browser
    .$(CUSTOMER_SELECTORS.locationText)
    .waitForDisplayed({ timeout: 50000 });
  return await browser.$(CUSTOMER_SELECTORS.locationText).getText();
}
