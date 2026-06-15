import { Browser } from "webdriverio";
import { PARTNER_SELECTORS } from "../selectors/partnerAuthSelectors";
import { PARTNER_PACKAGE } from "../../config";

export async function toggleAndAssertStatus(browser: Browser) {
  await browser.pause(5000);
  const currentStatus = await browser.$(PARTNER_SELECTORS.statusText).getText();
  const current = currentStatus.trim().toLowerCase();
  const target = current === "online" ? "offline" : "online";

  console.log(`Current status: ${currentStatus}`);
  console.log(
    `Toggling to: ${target.charAt(0).toUpperCase() + target.slice(1)}`
  );
  await browser.pause(3000);
  await browser.$(PARTNER_SELECTORS.statusSwitch).click();
  await browser.pause(10000);

  const messages = PARTNER_SELECTORS.successMessages[target];
  for (const message of messages) {
    await browser.$(message).waitForDisplayed({ timeout: 5000 });
  }

  await browser.$(PARTNER_SELECTORS.okButton).click();
  const newStatus = await browser.$(PARTNER_SELECTORS.statusText).getText();
  expect(newStatus.toLowerCase()).toBe(target);
  console.log(`New status after toggle: ${newStatus}`);

  if (newStatus === "Offline") {
    await browser.$(PARTNER_SELECTORS.menuButton).click();
    await browser.$(PARTNER_SELECTORS.logoutOption).click();
    await browser.pause(3000);

    const confirmLogout = await browser.$(
      `com.snapecab_stag.partner:id/tvConfirmMessage`
    );
    const confirmLogoutText = await confirmLogout.getText();
    expect(confirmLogoutText).toBe("Are you sure you want to logout?");
    await browser.$(PARTNER_SELECTORS.logoutConfirmButton).click();
    await browser.pause(3000);
    console.log("Logged out after switching to offline.");
  }
  return newStatus;
}
