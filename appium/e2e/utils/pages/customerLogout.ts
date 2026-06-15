import { Browser } from "webdriverio";
import { CUSTOMER_SELECTORS } from "../selectors/customerAuthSelectors";

export async function customerLogout(browser: Browser) {
  await browser.$(CUSTOMER_SELECTORS.hamburgerMenu).waitForDisplayed();
  await browser.$(CUSTOMER_SELECTORS.hamburgerMenu).click();
  await browser.$(CUSTOMER_SELECTORS.logoutOption).waitForDisplayed();
  await browser.$(CUSTOMER_SELECTORS.logoutOption).click();
  await browser.$(CUSTOMER_SELECTORS.logoutConfirmationText).waitForDisplayed();
  await browser.$(CUSTOMER_SELECTORS.logoutButton).waitForDisplayed({ timeout: 2000 });
  await browser.$(CUSTOMER_SELECTORS.logoutButton).click();
  await browser.pause(1000);
  //await browser.$(CUSTOMER_SELECTORS.loginSignupText).waitForDisplayed({ timeout: 10000 });
}
