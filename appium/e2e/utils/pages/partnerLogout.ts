import { Browser } from "webdriverio";
import { PARTNER_SELECTORS } from "../selectors/partnerAuthSelectors";

export async function partnerLogout(browser: Browser) {
  await browser.$(PARTNER_SELECTORS.menuButton).click();
  await browser.pause(5000);
  
  await browser.$(PARTNER_SELECTORS.logoutOption).click();
  await browser.pause(3000);

  await browser.$(PARTNER_SELECTORS.logoutConfirmButton).click();
  await browser.pause(5000);
}
