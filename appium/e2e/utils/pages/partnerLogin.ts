import { Browser } from "webdriverio";
import { PARTNER_SELECTORS } from "../selectors/partnerAuthSelectors";

export async function partnerLogin(browser: Browser, mobileNumber: string) {
  await browser
    .$(PARTNER_SELECTORS.mobileInput)
    .waitForDisplayed({ timeout: 50000 });
  const loginText = await browser.$(PARTNER_SELECTORS.loginText);
  expect(await loginText.getText()).toBe("Login / Signup");
  await browser.$(PARTNER_SELECTORS.mobileInput).setValue(mobileNumber);

  await browser.$(PARTNER_SELECTORS.loginButton).click();
  await browser.pause(3000);

  // Enter OTP (Assuming it's 6 digits, all "1"s)
  // for (let i = 1; i <= 6; i++) {
  //   const otpInput = PARTNER_SELECTORS.otpInput(i);
  //   await browser.$(otpInput).waitForDisplayed({ timeout: 10000 });
  //   await browser.$(otpInput).setValue("1");
  // }

  await Promise.all(
    Array.from({ length: 6 }, async (_, i) => {
      const el = await browser.$(PARTNER_SELECTORS.otpInput(i + 1));
      await el.waitForDisplayed({ timeout: 5000 });
      await el.setValue("1");
    })
  );

  await browser
    .$(PARTNER_SELECTORS.alertButton)
    .waitForDisplayed({ timeout: 50000 });
  await browser.$(PARTNER_SELECTORS.alertButton).click();
  await browser
    .$(PARTNER_SELECTORS.statusText)
    .waitForDisplayed({ timeout: 50000 });
  return await browser.$(PARTNER_SELECTORS.statusText).getText();
}
