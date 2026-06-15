import { Browser } from "webdriverio";
import { faker } from "@faker-js/faker";
import { PARTNER_SELECTORS } from "../selectors/partnerAuthSelectors";
import { CUSTOMER_SELECTORS } from "../selectors/customerAuthSelectors";

async function capturePhoto(browser: Browser) {
  await browser
    .$(PARTNER_SELECTORS.takePhoto)
    .waitForDisplayed({ timeout: 5000 });
  await browser.$(PARTNER_SELECTORS.takePhoto).click();
  await browser
    .$(PARTNER_SELECTORS.shutterButton)
    .waitForDisplayed({ timeout: 5000 });
  await browser.$(PARTNER_SELECTORS.shutterButton).click();
  await browser
    .$(PARTNER_SELECTORS.doneButton)
    .waitForDisplayed({ timeout: 5000 });
  await browser.$(PARTNER_SELECTORS.doneButton).click();
  await browser
    .$(PARTNER_SELECTORS.saveButton)
    .waitForDisplayed({ timeout: 5000 });
  await browser.$(PARTNER_SELECTORS.saveButton).click();
  await browser.pause(3000);
}

export async function scrollToElement(browser: Browser, elementScroll: any) {
  for (let i = 0; i < 6; i++) {
    const element = await browser.$(elementScroll);
    const isDisplayed = await element.isDisplayed().catch(() => false);

    if (isDisplayed) {
      console.log("Element is visible now.");
      break;
    }
    await browser.performActions([
      {
        type: "pointer",
        id: "finger1",
        parameters: { pointerType: "touch" },
        actions: [
          { type: "pointerMove", duration: 0, x: 500, y: 1200 },
          { type: "pointerDown", button: 0 },
          { type: "pause", duration: 200 },
          { type: "pointerMove", duration: 300, x: 500, y: 400 },
          { type: "pointerUp", button: 0 },
        ],
      },
    ]);

    await browser.pause(3000);
    await browser.releaseActions();
  }
}

let mobileNumber: string;
export function getGeneratedMobileNumber() {
  return mobileNumber;
}

export async function partnerSignup(browser: Browser) {
  mobileNumber = `60000${faker.number.int({
    min: 30000,
    max: 99999,
  })}`;
  const firstName = `QA-${faker.person.firstName()}`;
  const lastName = faker.person.lastName();
  const licennseNumber = `WB${faker.number.int({
    min: 3000000,
    max: 9999999,
  })}`;
  const aadhaarNumber = `00${faker.number.int({
    min: 3000000000,
    max: 9999999999,
  })}`;
  const panNumber = `AAAAA${faker.number.int({
    min: 3000,
    max: 9999,
  })}A`;

  await browser.pause(30000);
  expect(
    await browser.$(PARTNER_SELECTORS.loginScreenText).isDisplayed()
  ).toBeTruthy();
  console.log("New Partner Mobile No: ", mobileNumber);

  await browser.$(PARTNER_SELECTORS.mobileInput).setValue(mobileNumber);
  await browser.$(PARTNER_SELECTORS.continueButton).click();
  expect(
    await browser
      .$(PARTNER_SELECTORS.personalDetailsText)
      .waitForDisplayed({ timeout: 5000 })
  ).toBeTruthy();

  await browser.pause(3000);
  await browser.$(PARTNER_SELECTORS.firstNameField).setValue(firstName);
  await browser.$(PARTNER_SELECTORS.lastNameField).setValue(lastName);
  await browser.$(PARTNER_SELECTORS.dobField).click();
  await browser.$(PARTNER_SELECTORS.calendar).waitForExist();
  const selectedDate = browser.$(PARTNER_SELECTORS.selectedDateOnCalendar);
  await selectedDate.click();
  await browser.$(PARTNER_SELECTORS.alertButton).click();
  const genderSpinner = await browser.$(PARTNER_SELECTORS.genderField);
  await genderSpinner.click();
  await browser.pause(3000);

  await browser.performActions([
    {
      type: "pointer",
      id: "finger1",
      parameters: { pointerType: "touch" },
      actions: [
        { type: "pointerMove", duration: 0, x: 200, y: 1220 },
        { type: "pointerDown", button: 0 },
        { type: "pause", duration: 100 },
        { type: "pointerUp", button: 0 },
      ],
    },
  ]);

  await browser.releaseActions();
  await browser.pause(3000);
  await browser.$(CUSTOMER_SELECTORS.continueButton).click();
  await browser.pause(3000);
  await browser.$(PARTNER_SELECTORS.KYCdetailsHeader).isDisplayed();
  await browser.$(PARTNER_SELECTORS.licenseDetailsHeader).isDisplayed();
  await browser.$(PARTNER_SELECTORS.drivingLicenseLabel).isDisplayed();
  await browser.$(PARTNER_SELECTORS.licenseField).setValue(licennseNumber);
  await browser.$(PARTNER_SELECTORS.licenseIssueDatelabel).isDisplayed();
  await browser.$(PARTNER_SELECTORS.licenseIssueDateField).click();
  await browser.$(PARTNER_SELECTORS.calendar).waitForExist({ timeout: 5000 });

  const today = new Date().getDate();
  const randomDay = Math.floor(Math.random() * today) + 1;
  const allDates = await browser.$$(PARTNER_SELECTORS.enabledDates);

  let dateClicked = false;
  for (const dateElement of allDates) {
    const contentDesc = await dateElement.getAttribute("content-desc");
    if (contentDesc?.includes(` ${randomDay},`)) {
      await dateElement.click();
      dateClicked = true;
      console.log(`Clicked on: ${contentDesc}`);
      break;
    }
  }
  await browser.$(PARTNER_SELECTORS.alertButton).click();

  await browser.$(PARTNER_SELECTORS.licenseExpiryDatelabel).isDisplayed();
  await browser.$(PARTNER_SELECTORS.licenseExpiryDateField).click();
  await browser.$(PARTNER_SELECTORS.calendar).waitForExist({ timeout: 5000 });
  await browser.$(PARTNER_SELECTORS.yearPicker).click();
  await browser
    .$(PARTNER_SELECTORS.year2030)
    .waitForDisplayed({ timeout: 5000 });
  await browser.$(PARTNER_SELECTORS.year2030).click();
  await browser.pause(2000);

  const randomFutureDay = Math.floor(Math.random() * 28) + 1;
  const futureDates = await browser.$$(PARTNER_SELECTORS.enabledDates);

  let clicked = false;
  for (const el of futureDates) {
    const desc = await el.getAttribute("content-desc");
    if (desc?.includes(` ${randomFutureDay},`)) {
      await el.click();
      console.log(`Clicked on future date: ${desc}`);
      clicked = true;
      break;
    }
  }
  await browser.$(PARTNER_SELECTORS.alertButton).click();
  await browser
    .$(PARTNER_SELECTORS.drivingLicenseFrontCamera)
    .waitForDisplayed({ timeout: 5000 });
  await browser.$(PARTNER_SELECTORS.drivingLicenseFrontCamera).click();
  await capturePhoto(browser);
  await browser
    .$(PARTNER_SELECTORS.drivingLicenseBackCameraIcon)
    .waitForDisplayed({ timeout: 5000 });
  await browser.$(PARTNER_SELECTORS.drivingLicenseBackCameraIcon).click();
  await capturePhoto(browser);
  await browser
    .$(PARTNER_SELECTORS.mPrivahanScreenText)
    .waitForDisplayed({ timeout: 5000 });
  await browser.$(PARTNER_SELECTORS.mPrivahanScreenText).click();
  await capturePhoto(browser);
  await scrollToElement(browser, PARTNER_SELECTORS.aadharBackCameraIcon);

  await browser.$(PARTNER_SELECTORS.aadhaarDetailsLabel).isDisplayed();
  await browser.$(PARTNER_SELECTORS.aadhaarNumberLabel).isDisplayed();
  await browser.$(PARTNER_SELECTORS.aadhaarNumberField).setValue(aadhaarNumber);
  await browser.$(PARTNER_SELECTORS.aadharFrontCameraIcon).click();
  await capturePhoto(browser);
  await browser.$(PARTNER_SELECTORS.aadharBackCameraIcon).click();
  await capturePhoto(browser);
  await scrollToElement(browser, PARTNER_SELECTORS.livePhotoCameraIcon);

  await browser.$(PARTNER_SELECTORS.panDetailsLabel).isDisplayed();
  await browser.$(PARTNER_SELECTORS.panNumberLabel).isDisplayed();
  await browser.$(PARTNER_SELECTORS.panNumberField).setValue(panNumber);
  await browser.$(PARTNER_SELECTORS.panFrontCameraIcon).click();
  await capturePhoto(browser);
  await browser
    .$(PARTNER_SELECTORS.livePhotoLabel)
    .waitForDisplayed({ timeout: 5000 });
  await browser
    .$(PARTNER_SELECTORS.livePhotoInstruction)
    .waitForDisplayed({ timeout: 5000 });
  await browser.$(PARTNER_SELECTORS.livePhotoCameraIcon).click();
  await browser
    .$(PARTNER_SELECTORS.shutterButton)
    .waitForDisplayed({ timeout: 5000 });
  await browser.$(PARTNER_SELECTORS.shutterButton).click();
  await browser
    .$(PARTNER_SELECTORS.doneButton)
    .waitForDisplayed({ timeout: 5000 });
  await browser.$(PARTNER_SELECTORS.doneButton).click();
  await browser
    .$(PARTNER_SELECTORS.saveButton)
    .waitForDisplayed({ timeout: 5000 });
  await browser.$(PARTNER_SELECTORS.saveButton).click();
  await browser.$(PARTNER_SELECTORS.continueButton).click();
  await browser
    .$(PARTNER_SELECTORS.skipText)
    .waitForDisplayed({ timeout: 5000 });
  await browser.$(PARTNER_SELECTORS.skipText).click();
  await browser.$(PARTNER_SELECTORS.enterOtpHeader).isDisplayed();

  const expectedMobileNo = `+91${mobileNumber}`;
  const displayedElement = await browser.$(
    PARTNER_SELECTORS.displayedMobileNumber
  );
  await displayedElement.waitForDisplayed({ timeout: 3000 });
  const actualPhNo = await displayedElement.getText();
  console.log("Displayed mobile number text:", actualPhNo);
  expect(actualPhNo).toBe(expectedMobileNo);
  await browser.$(PARTNER_SELECTORS.didNotOtpText).isDisplayed();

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

  await browser.$(PARTNER_SELECTORS.verifyButton).click();
  await browser
    .$(PARTNER_SELECTORS.verificationPendingText)
    .waitForDisplayed({ timeout: 5000 });
  await browser.$(PARTNER_SELECTORS.verificationText).isDisplayed();
  await browser
    .$(PARTNER_SELECTORS.logOutButton)
    .waitForDisplayed();
  await browser.pause(3000);
  await browser.$(PARTNER_SELECTORS.logOutButton).click();
  await browser.pause(3000);
}
