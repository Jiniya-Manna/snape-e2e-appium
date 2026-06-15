import { SUPER_ADMIN_SELECTORS } from "../selectors/superAdminSelectors";
import { getGeneratedMobileNumber, scrollToElement } from "./partnerSignup";

export async function approveDriverPartner(driver: WebdriverIO.Browser) {
  // await driver.pause(3000);
  const element = await driver.$(SUPER_ADMIN_SELECTORS.driverMenu);
  element.scrollIntoView();

  await driver.$(SUPER_ADMIN_SELECTORS.driverMenu).waitForDisplayed({
    timeout: 5000,
  });
  await driver.$(SUPER_ADMIN_SELECTORS.driverMenu).click();
  await driver.$(SUPER_ADMIN_SELECTORS.driverMenuText).waitForDisplayed({
    timeout: 5000,
  });
  await driver.$(SUPER_ADMIN_SELECTORS.driverMenuText).click();
  await driver
    .$(SUPER_ADMIN_SELECTORS.headerText)
    .waitForDisplayed({ timeout: 5000 });
  const driverPageHeader = await driver
    .$(SUPER_ADMIN_SELECTORS.headerText)
    .getText();
  expect(driverPageHeader).toBe("DRIVERS");
  await driver
    .$(SUPER_ADMIN_SELECTORS.newDriversListTab)
    .waitForDisplayed({ timeout: 5000 });

  await driver.$(SUPER_ADMIN_SELECTORS.newDriversListTab).click();
  await driver
    .$(SUPER_ADMIN_SELECTORS.searchTable)
    .waitForDisplayed({ timeout: 5000 });
  const newPartnerMobileNo = getGeneratedMobileNumber();
  console.log("New Partner Mobile No: ", newPartnerMobileNo);
  await driver
    .$(SUPER_ADMIN_SELECTORS.searchTable)
    .setValue(newPartnerMobileNo);
  await driver.pause(3000);
  await driver.$(SUPER_ADMIN_SELECTORS.documentOpenButton).waitForDisplayed({
    timeout: 5000,
  });
  await driver.$(SUPER_ADMIN_SELECTORS.documentOpenButton).click();
  const driverStatus = await driver
    .$(SUPER_ADMIN_SELECTORS.driverStatusText)
    .getText();
  console.log("Driver status: ", driverStatus);
  expect(driverStatus).toBe("New");
  await driver.$(SUPER_ADMIN_SELECTORS.documentType1).click();
  await driver.pause(3000);

  const livePhotoPageHeader = await driver
    .$(SUPER_ADMIN_SELECTORS.documentDetailsPageHeader)
    .getText();
  console.log("Live Photo Page Header: ", livePhotoPageHeader);
  expect(livePhotoPageHeader).toBe("Live Photo");
  await driver.$(SUPER_ADMIN_SELECTORS.approveButton).click();
  await driver.pause(3000);
  await driver.$(SUPER_ADMIN_SELECTORS.approveDocButton).click();
  await driver.pause(3000);

  await driver.$(SUPER_ADMIN_SELECTORS.documentType2).click();
  const drivingLicensePageHeader = await driver
    .$(SUPER_ADMIN_SELECTORS.documentDetailsPageHeader)
    .getText();
  console.log("Driver License Page Header: ", drivingLicensePageHeader);
  expect(drivingLicensePageHeader).toBe("Driving Licence");
  await driver.$(SUPER_ADMIN_SELECTORS.approveButton).click();
  await driver.pause(2000);
  await driver.$(SUPER_ADMIN_SELECTORS.approveDocButton).click();

  await driver.$(SUPER_ADMIN_SELECTORS.documentType3).click();
  const aadhaarCardPageHeader = await driver
    .$(SUPER_ADMIN_SELECTORS.documentDetailsPageHeader)
    .getText();
  console.log("Aadhaar Card Page Header: ", aadhaarCardPageHeader);
  expect(aadhaarCardPageHeader).toBe("Adhaarcard Details");
  await driver.$(SUPER_ADMIN_SELECTORS.approveButton).click();
  await driver.pause(2000);
  await driver.$(SUPER_ADMIN_SELECTORS.approveDocButton).click();

  await driver.$(SUPER_ADMIN_SELECTORS.documentType4).click();
  const panDetailsPageHeader = await driver
    .$(SUPER_ADMIN_SELECTORS.documentDetailsPageHeader)
    .getText();
  console.log("Pan Details Page Header: ", panDetailsPageHeader);
  expect(panDetailsPageHeader).toBe("PAN Details");
  await driver.$(SUPER_ADMIN_SELECTORS.approveButton).click();
  await driver.pause(2000);
  await driver.$(SUPER_ADMIN_SELECTORS.approveDocButton).click();
  await driver.pause(3000);

  await driver.$(SUPER_ADMIN_SELECTORS.driverBreadcrumb).click();
  await driver.pause(3000);
  await driver.$(SUPER_ADMIN_SELECTORS.newDriversListTab).click();
  await driver.$(SUPER_ADMIN_SELECTORS.searchTable).setValue("6000034120");
  await driver.pause(3000);
  await driver.$(SUPER_ADMIN_SELECTORS.approveIcon).click();
  await driver.pause(3000);

  // const payoutDropdown = driver.$(SUPER_ADMIN_SELECTORS.payOutField);
  // await payoutDropdown.waitForDisplayed({ timeout: 5000 });
  await driver.$(SUPER_ADMIN_SELECTORS.payOutField).click();
  // await payoutDropdown.selectByAttribute("value", "MG");
  // let payoutOption = driver.$('//option[text()="MG"]'); // Adjust tag based on HTML
  await driver.$('//option[text()="MG"]').click();
  await driver.pause(2000);

  const storeListInput = await driver.$(SUPER_ADMIN_SELECTORS.storeField);
  // await storeListInput.waitForDisplayed({ timeout: 5000 });
  await storeListInput.click();
  const storeOption = await driver.$('//option[text()="Test Hub"]'); // Adjust tag based on HTML
  await storeOption.click();
  await driver.pause(2000);

  const shiftPrefDropdown = await driver.$(
    SUPER_ADMIN_SELECTORS.shiftPreferenceField
  );
  await shiftPrefDropdown.waitForDisplayed({ timeout: 5000 });
  await shiftPrefDropdown.click();
  const shiftOption = await driver.$('//option[text()="Weekends"]'); // Adjust tag based on HTML
  await shiftOption.click();
  await driver.pause(2000);

  const shiftDayPrefDropdown = await driver.$(
    SUPER_ADMIN_SELECTORS.shiftDayPreferenceField
  );
  await shiftDayPrefDropdown.waitForDisplayed({ timeout: 5000 });
  await shiftDayPrefDropdown.click();
  const shiftDayOption = await driver.$('//option[text()="all days"]'); // Adjust tag based on HTML
  await shiftDayOption.click();
  await driver.pause(2000);

  const approveButton = await driver.$(
    SUPER_ADMIN_SELECTORS.approveButtonOnModal
  );
  await approveButton.waitForDisplayed({ timeout: 5000 });
  await approveButton.click();
  await driver.$(SUPER_ADMIN_SELECTORS.newDriversListTab).waitForDisplayed({
    timeout: 5000,
  });
  await driver.$(SUPER_ADMIN_SELECTORS.newDriversListTab).click();
  await driver
    .$(SUPER_ADMIN_SELECTORS.searchTable)
    .waitForDisplayed({ timeout: 5000 });
  await driver
    .$(SUPER_ADMIN_SELECTORS.searchTable)
    .setValue(newPartnerMobileNo);
  await driver.pause(3000);
  const noDataAvailableText = await driver
    .$(SUPER_ADMIN_SELECTORS.emptyDataTableText)
    .getText();
  expect(noDataAvailableText).toBe("No data available in table");
}
