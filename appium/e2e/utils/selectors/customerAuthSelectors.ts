import { CUSTOMER_PACKAGE } from "../../config";

export const CUSTOMER_SELECTORS = {
  mobileInput: `id=${CUSTOMER_PACKAGE}:id/etMobileNumber`,
  loginButton: `id=${CUSTOMER_PACKAGE}:id/btnLogin`,
  otpInput: (index: number) => `id=${CUSTOMER_PACKAGE}:id/etOtp${index}`,
  locationText: `id=${CUSTOMER_PACKAGE}:id/tvLocation`,

  // Logout Selectors
  hamburgerMenu: `id=${CUSTOMER_PACKAGE}:id/ivHamburger`,
  logoutOption: `id=${CUSTOMER_PACKAGE}:id/navLogout`,
  logoutConfirmationText:
    "//android.widget.TextView[@text='Are you sure you want to logout from SnapE Cabs?']",
  logoutButton: `id=${CUSTOMER_PACKAGE}:id/tvLogout`,
  loginSignupText: "//android.widget.TextView[@text='Login/Signup']",

  // Sign up Selectors
  loginScreenText: '//android.widget.TextView[@text="Login/Signup"]',
  continueButton: '//android.widget.Button[@text="Continue"]',
  joinUsText: '//android.widget.TextView[@text="Join us on our green journey"]',
  firstNameField: `id=${CUSTOMER_PACKAGE}:id/etFirstName`,
  lastNameField: `id=${CUSTOMER_PACKAGE}:id/etLastName`,
  emailField: `id=${CUSTOMER_PACKAGE}:id/etEmail`,
  manageAddressOption: `id=${CUSTOMER_PACKAGE}:id/navManageAddress`,
};
