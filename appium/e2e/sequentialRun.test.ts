import { execSync } from "child_process";

const testFiles = [
  "e2e/customer/auth/login-logout-customer.test.ts",
  "e2e/partner/auth/login-partner.test.ts",
  "e2e/customer/auth/sign-up-customer.test.ts",
  "e2e/partner/auth/partner-sign-up.test.ts",
  "e2e/partner/auth/partner-status-change.test.ts",
  "e2e/cityRide/city-ev/city-ride-booking-flow.test.ts",
  "e2e/cityRental/city-ev/city-rental-booking-flow.test.ts",
  "e2e/partner/auth-negative/different-vehicle-logout.test.ts",
  "e2e/partner/auth-negative/hub-mismatch-vehicle-online.test.ts",

  // "hoichoi"
  "e2e/partner/auth-negative/online-with-busy-vehicle.test.ts",
  "e2e/cityRide/premium/premium-city-ride-booking-flow.test.ts",
  "e2e/customer/manageAddress/addressCRUD.test.ts",
  "e2e/cityRide/city-ev/booking-for-favorite-place.test.ts",
  "e2e/cityRental/premium/premium-city-rental-booking-flow.test.ts",
  "e2e/cityRide/city-ev/city-ev-with-promocode-flow.test.ts",
  "e2e/cityRental/city-ev/city-rental-for-favorite-place.test.ts"
];

for (const file of testFiles) {
  console.log(`\n=== Running: ${file} ===`);
  try {
    execSync(
      `NODE_OPTIONS="--no-warnings --experimental-vm-modules" npx dotenv -e .env -- npx jest --runInBand --no-cache "${file}"`,
      { stdio: "inherit" }
    );
  } catch (error) {
    console.error(`❌ Failed: ${file}`);
  }
}
