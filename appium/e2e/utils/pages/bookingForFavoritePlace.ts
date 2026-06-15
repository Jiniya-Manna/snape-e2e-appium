import { RIDE_SELECTORS } from "../selectors/rideSelectors";

const addresses = [
  "Airport 1 No. Gate",
  "Howrah Station",
  "Biswa Bangla Gate",
  "Eco Park",
  "Airport 1 No. Gate",
];

export const BookingForFavoritePlacePage = {
  async bookCityRentalForFavoritePlace(customerBrowser: WebdriverIO.Browser) {
    await customerBrowser
      .$(RIDE_SELECTORS.cityRentalCard)
      .waitForExist({ timeout: 5000 });
    await customerBrowser.$(RIDE_SELECTORS.cityRentalCard).click();

    await customerBrowser
      .$(RIDE_SELECTORS.whereToField)
      .waitForExist({ timeout: 5000 });
    await customerBrowser.$(RIDE_SELECTORS.whereToField).click();
    await customerBrowser
      .$(
        `//android.widget.TextView[@resource-id="com.snapecab_stag.customer:id/tvRideAddressSave"]`
      )
      .click();

    await customerBrowser.pause(3000);
    await customerBrowser
      .$(`id=com.snapecab_stag.customer:id/clContainer`)
      .click();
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

  async bookCityRideForFavoritePlace(customerBrowser: WebdriverIO.Browser) {
    await customerBrowser
      .$(RIDE_SELECTORS.rideAddressInput)
      .waitForExist({ timeout: 5000 });
    await customerBrowser.$(RIDE_SELECTORS.rideAddressInput).click();
    await customerBrowser
      .$(RIDE_SELECTORS.whereToGoField)
      .waitForExist({ timeout: 5000 });
    await customerBrowser.$(RIDE_SELECTORS.whereToGoField).click();
    await customerBrowser
      .$(
        `//android.widget.TextView[@resource-id="com.snapecab_stag.customer:id/tvRideAddressSave"]`
      )
      .click();

    await customerBrowser.pause(3000);
    await customerBrowser
      .$(`id=com.snapecab_stag.customer:id/clContainer`)
      .click();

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
};
