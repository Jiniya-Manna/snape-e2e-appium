import { RIDE_SELECTORS } from "../selectors/rideSelectors";

const addresses = [
  "Airport 1 No. Gate",
  "Howrah Station",
  "Biswa Bangla Gate",
  "Eco Park",
  "Airport 1 No. Gate",
];

export const CityRidePage = {
  async bookCityRide(customerBrowser: WebdriverIO.Browser) {
    await customerBrowser
      .$(RIDE_SELECTORS.rideAddressInput)
      .waitForExist({ timeout: 5000 });
    await customerBrowser.$(RIDE_SELECTORS.rideAddressInput).click();
    await customerBrowser
      .$(RIDE_SELECTORS.whereToGoField)
      .waitForExist({ timeout: 5000 });
    await customerBrowser.$(RIDE_SELECTORS.whereToGoField).click();
    const randomAddress =
      addresses[Math.floor(Math.random() * addresses.length)];
    await customerBrowser
      .$(RIDE_SELECTORS.rideAddressInput)
      .setValue(randomAddress);
    await customerBrowser.pause(3000);
    await customerBrowser.$(RIDE_SELECTORS.dropAddress).click();
    await customerBrowser.pause(3000);
    await customerBrowser.$(RIDE_SELECTORS.doneButton).click();
    await customerBrowser
      .$(RIDE_SELECTORS.selectVehicle)
      .waitForExist({ timeout: 5000 });
    await customerBrowser
      .$(RIDE_SELECTORS.vehicleName)
      .waitForExist({ timeout: 5000 });
    await customerBrowser.pause(2000);
    await customerBrowser.$(RIDE_SELECTORS.confirmVehicleButton).click();
    await customerBrowser.pause(3000);
    await customerBrowser.$(RIDE_SELECTORS.confirmPickupButton).click();
    await customerBrowser.pause(5000);
  },

  async acceptRide(partnerBrowser: WebdriverIO.Browser) {
    await partnerBrowser
      .$(RIDE_SELECTORS.acceptRideButton)
      .waitForExist({ timeout: 5000 });
    await partnerBrowser.$(RIDE_SELECTORS.acceptRideButton).click();
    await partnerBrowser.pause(5000);
  },

  async extractOTPFromScreen(
    customerBrowser: WebdriverIO.Browser,
    waitForSelector: string,
    otpTextSelector: string
  ): Promise<string> {
    await customerBrowser.$(waitForSelector).waitForExist({ timeout: 5000 });
    const otpElement = customerBrowser.$(otpTextSelector);
    const fullText = await otpElement.getText();
    const otpMatch = fullText.match(/\d+/);

    if (otpMatch) {
      return otpMatch[0];
    } else {
      throw new Error("OTP not found in the text!");
    }
  },

  async swipeSlider(partnerBrowser: WebdriverIO.Browser, selector: string) {
    const swipeElement = partnerBrowser.$(selector);
    const location = await swipeElement.getLocation();
    const size = await swipeElement.getSize();
    const screenSize = await partnerBrowser.getWindowRect();
    const startFrom = Math.max(location.x + 10, screenSize.width * 0.1);
    const endTo = Math.min(
      location.x + size.width - 10,
      screenSize.width * 0.9
    );

    await partnerBrowser.performActions([
      {
        type: "pointer",
        id: "finger1",
        parameters: { pointerType: "touch" },
        actions: [
          {
            type: "pointerMove",
            duration: 0,
            x: startFrom,
            y: location.y + size.height / 2,
          },
          { type: "pointerDown", button: 0 },
          { type: "pause", duration: 100 },
          {
            type: "pointerMove",
            duration: 500,
            x: endTo,
            y: location.y + size.height / 2,
          },
          { type: "pointerUp", button: 0 },
        ],
      },
    ]);
    await partnerBrowser.pause(5000);
  },

  async customerSeesDriverHasArrived(customerBrowser: WebdriverIO.Browser) {
    await customerBrowser
      .$(RIDE_SELECTORS.driverArrivedText)
      .waitForExist({ timeout: 5000 });
    await customerBrowser
      .$(RIDE_SELECTORS.callButton)
      .waitForExist({ timeout: 2000 });
    await customerBrowser
      .$(RIDE_SELECTORS.chatButton)
      .waitForExist({ timeout: 2000 });
    await customerBrowser
      .$(RIDE_SELECTORS.cancelBookingButton)
      .waitForExist({ timeout: 2000 });
    await customerBrowser.pause(6000);
  },

  async enterOtp(browser: WebdriverIO.Browser, otp: string) {
    for (let i = 0; i < otp.length; i++) {
      const inputField = browser.$(`id=${RIDE_SELECTORS.otpFields[i]}`);
      await inputField.waitForExist({ timeout: 2000 });
      await inputField.click();
      await browser.pause(500);
      await inputField.addValue(otp[i]);
    }
  },

  async validateAmount(customerBrowser: WebdriverIO.Browser) {
    const invoiceAmountElement = customerBrowser.$(
      RIDE_SELECTORS.invoiceAmount
    );
    const invoiceAmountText = await invoiceAmountElement.getText();
    const invoiceAmount = parseFloat(invoiceAmountText.replace(/[^0-9.]/g, ""));

    await customerBrowser.$(RIDE_SELECTORS.invoiceReceipt).click();
    await customerBrowser.$(RIDE_SELECTORS.receiptDetailsText).waitForExist();
    const grandTotalElement = await customerBrowser.$(
      RIDE_SELECTORS.grandTotalAmount
    );
    const grandTotalText = await grandTotalElement.getText();
    const grandTotal = parseFloat(grandTotalText.replace(/[^0-9.]/g, ""));
    console.log(`Invoice Amount: ${invoiceAmount}, Grand Total: ${grandTotal}`);
    expect(grandTotal).toBe(invoiceAmount);
  },

  async bookCityRental(customerBrowser: WebdriverIO.Browser) {
    await customerBrowser
      .$(RIDE_SELECTORS.cityRentalCard)
      .waitForExist({ timeout: 5000 });
    await customerBrowser.$(RIDE_SELECTORS.cityRentalCard).click();

    await customerBrowser
      .$(RIDE_SELECTORS.whereToField)
      .waitForExist({ timeout: 5000 });
    await customerBrowser.$(RIDE_SELECTORS.whereToField).click();
    const randomAddress =
      addresses[Math.floor(Math.random() * addresses.length)];
    await customerBrowser
      .$(RIDE_SELECTORS.rideAddressInput)
      .setValue(randomAddress);
    await customerBrowser.pause(3000);
    await customerBrowser.$(RIDE_SELECTORS.dropAddress).click();
    await customerBrowser.pause(3000);
    await customerBrowser.$(RIDE_SELECTORS.doneButton).click();
    const infoTexts = [
      "SnapE City Rentals",
      "Ideal for corporate meetings, sightseeing adventures and trips with multiple stops.",
      "Reserve your spot now or schedule for a future date.",
      "Customers are responsible for paying tolls and parking fees directly during the journey.",
      "You can reserve a rental for a duration of up to 12 hours.",
      "Our rental service are available within city limits, outstations are not covered.",
    ];

    for (const text of infoTexts) {
      await customerBrowser
        .$(`//android.widget.TextView[@text="${text}"]`)
        .waitForExist({ timeout: 3000 });
    }

    await customerBrowser.$(RIDE_SELECTORS.getStartedButton).click();
    await customerBrowser
      .$(RIDE_SELECTORS.selectPackageHeader)
      .waitForExist({ timeout: 3000 });
    await customerBrowser.$(RIDE_SELECTORS.firstPackageOption).click();
    await customerBrowser
      .$(RIDE_SELECTORS.estimatedFareTitle)
      .waitForExist({ timeout: 5000 });
    await customerBrowser.$(RIDE_SELECTORS.confirmVehicleButton).click();
    await customerBrowser.pause(3000);
    await customerBrowser.$(RIDE_SELECTORS.confirmPickupButton).click();
    await customerBrowser.pause(5000);
  },

  async upgradeTripPackage(customerBrowser: WebdriverIO.Browser) {
    await customerBrowser
      .$(RIDE_SELECTORS.rentalPackageUpgradeBtn)
      .waitForExist();
    await customerBrowser.$(RIDE_SELECTORS.rentalPackageUpgradeBtn).click();
    await customerBrowser.pause(3000);
    await customerBrowser.$(RIDE_SELECTORS.upgradePackageOption).waitForExist();
    await customerBrowser.$(RIDE_SELECTORS.upgradePackageOption).click();
    await customerBrowser.pause(2000);
    await customerBrowser.$(RIDE_SELECTORS.upgradeNowBtn).click();
    await customerBrowser.pause(2000);
    await customerBrowser.$(RIDE_SELECTORS.okBtn).click();
  },

  async confirmRideUpgradeAlert(partnerBrowser: WebdriverIO.Browser) {
    await partnerBrowser.$(RIDE_SELECTORS.alertTitle).waitForExist();
    await partnerBrowser.$(RIDE_SELECTORS.alertMessage).waitForExist();
    await partnerBrowser.pause(3000);
    await partnerBrowser.$(RIDE_SELECTORS.alertOkBtn).click();
    await partnerBrowser.pause(3000);
  },

  async bookPremiumCityRide(customerBrowser: WebdriverIO.Browser) {
    await customerBrowser
      .$(RIDE_SELECTORS.rideAddressInput)
      .waitForExist({ timeout: 5000 });
    await customerBrowser
      .$('//android.widget.TextView[@text="City Ride"]')
      .click();
    await customerBrowser
      .$(RIDE_SELECTORS.whereToGoField)
      .waitForExist({ timeout: 5000 });
    await customerBrowser.$(RIDE_SELECTORS.whereToGoField).click();
    const randomAddress =
      addresses[Math.floor(Math.random() * addresses.length)];
    await customerBrowser
      .$(RIDE_SELECTORS.rideAddressInput)
      .setValue(randomAddress);
    await customerBrowser.pause(3000);
    await customerBrowser.$(RIDE_SELECTORS.dropAddress).click();
    await customerBrowser.pause(3000);
    await customerBrowser.$(RIDE_SELECTORS.doneButton).click();
    await customerBrowser
      .$(RIDE_SELECTORS.selectVehicle)
      .waitForExist({ timeout: 5000 });
    await customerBrowser
      .$(
        '//android.widget.TextView[@resource-id="com.snapecab_stag.customer:id/tvVehicleName" and @text="SnapE Premium"]'
      )
      .waitForExist({ timeout: 5000 });
    await customerBrowser
      .$(
        '//android.widget.TextView[@resource-id="com.snapecab_stag.customer:id/tvVehicleName" and @text="SnapE Premium"]'
      )
      .click();
    await customerBrowser.pause(2000);
    await customerBrowser
      .$('//android.widget.TextView[@text="Confirm SnapE Premium"]')
      .click();
    await customerBrowser.pause(3000);
    await customerBrowser.$(RIDE_SELECTORS.confirmPickupButton).click();
    await customerBrowser.pause(5000);
  },

  async bookPremiumCityRental(customerBrowser: WebdriverIO.Browser) {
    await customerBrowser
      .$(RIDE_SELECTORS.rideAddressInput)
      .waitForExist({ timeout: 5000 });
    await customerBrowser.$(RIDE_SELECTORS.rideAddressInput).click();
    await customerBrowser
      .$('//android.widget.LinearLayout[@content-desc="Rental"]')
      .click();
    await customerBrowser
      .$(RIDE_SELECTORS.whereToGoField)
      .waitForExist({ timeout: 5000 });
    await customerBrowser.$(RIDE_SELECTORS.whereToGoField).click();
    const randomAddress =
      addresses[Math.floor(Math.random() * addresses.length)];
    await customerBrowser
      .$(RIDE_SELECTORS.rideAddressInput)
      .setValue(randomAddress);
    await customerBrowser.pause(3000);
    await customerBrowser.$(RIDE_SELECTORS.dropAddress).click();
    await customerBrowser.pause(3000);
    await customerBrowser.$(RIDE_SELECTORS.doneButton).click();
    const infoTexts = [
      "SnapE City Rentals",
      "Ideal for corporate meetings, sightseeing adventures and trips with multiple stops.",
      "Reserve your spot now or schedule for a future date.",
      "Customers are responsible for paying tolls and parking fees directly during the journey.",
      "You can reserve a rental for a duration of up to 12 hours.",
      "Our rental service are available within city limits, outstations are not covered.",
    ];

    for (const text of infoTexts) {
      await customerBrowser
        .$(`//android.widget.TextView[@text="${text}"]`)
        .waitForExist({ timeout: 3000 });
    }

    await customerBrowser.$(RIDE_SELECTORS.getStartedButton).click();
    await customerBrowser
      .$(RIDE_SELECTORS.selectPackageHeader)
      .waitForExist({ timeout: 3000 });
    await customerBrowser.$(RIDE_SELECTORS.secondPackageOption).click();
    await customerBrowser
      .$(RIDE_SELECTORS.estimatedFareTitle)
      .waitForExist({ timeout: 5000 });
    await customerBrowser
      .$(
        '//android.widget.TextView[@resource-id="com.snapecab_stag.customer:id/tvVehicleName" and @text="SnapE Premium"]'
      )
      .waitForExist({ timeout: 5000 });
    await customerBrowser
      .$(
        '//android.widget.TextView[@resource-id="com.snapecab_stag.customer:id/tvVehicleName" and @text="SnapE Premium"]'
      )
      .click();
    await customerBrowser.pause(2000);
    await customerBrowser
      .$('//android.widget.TextView[@text="Confirm SnapE Premium"]')
      .click();
    await customerBrowser.pause(3000);
    await customerBrowser.$(RIDE_SELECTORS.confirmPickupButton).click();
    await customerBrowser.pause(5000);
    await customerBrowser.$(RIDE_SELECTORS.confirmVehicleButton).click();
    await customerBrowser.pause(3000);
    await customerBrowser.$(RIDE_SELECTORS.confirmPickupButton).click();
    await customerBrowser.pause(5000);
  },
};
