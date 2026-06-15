import { RIDE_SELECTORS } from "../selectors/rideSelectors";

const addresses = [
  "Airport 1 No. Gate",
  "Howrah Station",
  "Biswa Bangla Gate",
  "Eco Park",
  "Airport 1 No. Gate",
];

export const PromoCodePage = {
  async bookCityRideWithPromo(customerBrowser: WebdriverIO.Browser) {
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
    await customerBrowser
      .$(RIDE_SELECTORS.selectVehicle)
      .waitForExist({ timeout: 5000 });
    await customerBrowser
      .$(RIDE_SELECTORS.selectVehicle)
      .waitForExist({ timeout: 5000 });

    const vehicleCard = await customerBrowser.$(RIDE_SELECTORS.vehicleCard);
    const amountElement = await vehicleCard.$(RIDE_SELECTORS.vehicleCardAmount);
    await amountElement.waitForExist({ timeout: 5000 });
    const originalAmountText = await amountElement.getText();
    console.log("Original amount:", originalAmountText);

    const originalAmount: number = parseFloat(
      originalAmountText.replace(/[^\d.]/g, "")
    );

    await customerBrowser.pause(3000);

    const promoCodeOptionText = await customerBrowser
      .$(RIDE_SELECTORS.promoCodeOption)
      .getText();
    console.log("Promo Code Option Text: ", promoCodeOptionText);
    expect(promoCodeOptionText).toBe("Promo code");

    await customerBrowser.$(RIDE_SELECTORS.promoArrow).click();
    const promoCodePageHeader = await customerBrowser
      .$(RIDE_SELECTORS.promoCodePageHeader)
      .getText();
    console.log("Promo Code Page Header: ", promoCodePageHeader);
    expect(promoCodePageHeader).toBe("Promo code");

    await customerBrowser.$(RIDE_SELECTORS.applyPromoCodeButton).click();
    await customerBrowser.pause(3000);

    const discountedAmountElement = await vehicleCard.$(
      RIDE_SELECTORS.vehicleCardAmount
    );
    const discountedAmountText = await discountedAmountElement.getText();
    console.log("Discounted amount:", discountedAmountText);

    // 7. Round and compare
    const discountedAmount: number = Math.round(
      parseFloat(discountedAmountText.replace(/[^\d.]/g, ""))
    );
    const expectedAmount: number = Math.floor(originalAmount * 0.7);

    console.log(`Expected discounted amount: ${expectedAmount}`);

    if (discountedAmount === expectedAmount) {
      console.log("✅ Discount applied correctly");
    } else {
      console.error(
        `❌ Discount incorrect. Expected ${expectedAmount} but got ${discountedAmount}`
      );
    }

    await customerBrowser.pause(2000);
    await customerBrowser.$(RIDE_SELECTORS.confirmVehicleButton).click();
    await customerBrowser.pause(3000);
    await customerBrowser.$(RIDE_SELECTORS.confirmPickupButton).click();
  },
};
