import { App } from "../../utils/app";
import { customerLogin } from "../../utils/pages/customerLogin";
import { partnerLogin } from "../../utils/pages/partnerLogin";
import { CityRidePage } from "../../utils/pages/bookingFlow";
import { RIDE_SELECTORS } from "../../utils/selectors/rideSelectors";
import { ManageAddressPage } from "../../utils/pages/manageAddress";
import { CUSTOMER_SELECTORS } from "../../utils/selectors/customerAuthSelectors";
import { BookingForFavoritePlacePage } from "../../utils/pages/bookingForFavoritePlace";

jest.setTimeout(6000000);

describe("City Ride Booking Flow for Favorite Place", () => {
  let app1: App;
  let app2: App;
  let customerBrowser: WebdriverIO.Browser;
  let partnerBrowser: WebdriverIO.Browser;
  let otp: string;

  beforeAll(async () => {
    app1 = new App();
    app2 = new App();

    customerBrowser = await app1.openCustomerApp();
    const locationText = await customerLogin(
      customerBrowser,
      process.env.CUSTOMER_MOBILE_NUMBER as string
    );
    expect(locationText).toBe("Kolkata");

    partnerBrowser = await app2.openPartnerApp();
    const statusText = await partnerLogin(
      partnerBrowser,
      process.env.PARTNER_MOBILE_NUMBER as string
    );
    expect(statusText).toMatch("Online");
  });

  it("Add favorite place", async () => {
    await ManageAddressPage.addNewAddress(customerBrowser);
    await customerBrowser.$("id=com.snapecab_stag.customer:id/ivBack").click();
  });

  it("Customer books a city ride for the favourite place", async () => {
    await BookingForFavoritePlacePage.bookCityRideForFavoritePlace(customerBrowser);
  });

  it("Partner accepts the ride", async () => {
    await CityRidePage.acceptRide(partnerBrowser);
  });

  it("Customer sees OTP", async () => {
    otp = await CityRidePage.extractOTPFromScreen(
      customerBrowser,
      RIDE_SELECTORS.driverOnTheWayText,
      RIDE_SELECTORS.otpText
    );
    console.log("Extracted OTP:", otp);
  });

  it("Partner swipes to arrive", async () => {
    await partnerBrowser.pause(10000);
    await CityRidePage.swipeSlider(partnerBrowser, RIDE_SELECTORS.swipeSlider);
  });

  it("Customer sees driver has arrived", async () => {
    await customerBrowser
      .$(RIDE_SELECTORS.driverArrivedText)
      .waitForExist({ timeout: 3000 });
    await customerBrowser
      .$(RIDE_SELECTORS.callButton)
      .waitForExist({ timeout: 2000 });
    await customerBrowser
      .$(RIDE_SELECTORS.chatBtn)
      .waitForExist({ timeout: 2000 });
    await customerBrowser
      .$(RIDE_SELECTORS.cancelBookingButton)
      .waitForExist({ timeout: 2000 });
    await customerBrowser.pause(3000);
  });

  it("Driver starts the ride", async () => {
    await partnerBrowser.$(RIDE_SELECTORS.arrivedToPickupText).waitForExist();
    await CityRidePage.swipeSlider(partnerBrowser, RIDE_SELECTORS.swipeSlider);
  });

  it("Driver enters OTP to start ride", async () => {
    await partnerBrowser.$(RIDE_SELECTORS.enterOtpText).waitForExist();
    await partnerBrowser.$(RIDE_SELECTORS.otpInfoText).waitForExist();
    await CityRidePage.enterOtp(partnerBrowser, otp);
    await CityRidePage.swipeSlider(partnerBrowser, RIDE_SELECTORS.swipeSlider);
  });

  it("Trip started on the customer side", async () => {
    await customerBrowser.$(RIDE_SELECTORS.tripStartedText).waitForExist();
    await customerBrowser.pause(3000);
  });

  it("Driver ends the ride", async () => {
    await partnerBrowser.$(RIDE_SELECTORS.onTheWayText).waitForExist();
    await partnerBrowser.pause(2000);
    await CityRidePage.swipeSlider(partnerBrowser, RIDE_SELECTORS.swipeSlider);
  });

  it("Driver marks as cash payment", async () => {
    await partnerBrowser.$(RIDE_SELECTORS.rideCompletedText).waitForExist();
    await partnerBrowser.$(RIDE_SELECTORS.paymentPendingText).waitForExist();
    await partnerBrowser.$(RIDE_SELECTORS.waitForPaymentText).waitForExist();
    await CityRidePage.swipeSlider(partnerBrowser, RIDE_SELECTORS.swipeSlider);
  });

  it("Customer sees the trip details", async () => {
    await customerBrowser.$(RIDE_SELECTORS.tripDetailsText).waitForExist();
    await customerBrowser.$(RIDE_SELECTORS.parameterText).waitForExist();
    await CityRidePage.validateAmount(customerBrowser);
    await customerBrowser.$(RIDE_SELECTORS.backBtn).click();
    await customerBrowser.pause(2000);
  });

  it("Customer gives feedback to the driver", async () => {
    await customerBrowser.$(RIDE_SELECTORS.commentBox).setValue("Good");
    await customerBrowser.$(RIDE_SELECTORS.submitBtn).click();
    await customerBrowser.pause(2000);
  });

  it("Driver confirms the payment", async () => {
    await partnerBrowser
      .$(RIDE_SELECTORS.amountToCollectText)
      .waitForExist({ timeout: 5000 });
    await partnerBrowser.$(RIDE_SELECTORS.billDetailsText).waitForExist();
    await partnerBrowser.$(RIDE_SELECTORS.baseFeeText).waitForExist();
    await partnerBrowser.$(RIDE_SELECTORS.gstText).waitForExist();
    await CityRidePage.swipeSlider(partnerBrowser, RIDE_SELECTORS.swipeSlider);
    await partnerBrowser.pause(2000);
  });

  it("Driver gives rating to the customer", async () => {
    await partnerBrowser.$(RIDE_SELECTORS.ratingBar).setValue(5);
    await partnerBrowser.$(RIDE_SELECTORS.reviewInput).setValue("Good");
    await partnerBrowser.$(RIDE_SELECTORS.customerReviewSubmitBtn).click();
    await partnerBrowser.pause(2000);
  });

  it("Customer gives feedback to the driver", async () => {
    await customerBrowser
      .$(CUSTOMER_SELECTORS.hamburgerMenu)
      .waitForDisplayed();
    await customerBrowser.$(CUSTOMER_SELECTORS.hamburgerMenu).click();
    await customerBrowser.$(CUSTOMER_SELECTORS.manageAddressOption).click();
    await customerBrowser.pause(2000);
    await ManageAddressPage.deleteAddress(customerBrowser);
    await customerBrowser.$("id=com.snapecab_stag.customer:id/ivBack").click();
  });
});
