import type { Browser } from "webdriverio";
import { CUSTOMER_SELECTORS } from "../selectors/customerAuthSelectors";

export const ManageAddressPage = {
  async addNewAddress(browser: Browser) {
    await browser.$(CUSTOMER_SELECTORS.hamburgerMenu).waitForDisplayed();
    await browser.$(CUSTOMER_SELECTORS.hamburgerMenu).click();
    await browser.$(CUSTOMER_SELECTORS.manageAddressOption).click();
    await browser.pause(2000);

    const pageHeader = await browser.$(
      `//android.widget.TextView[@resource-id="com.snapecab_stag.customer:id/tvCenterCategoryName"]`
    );
    const headerText = await pageHeader.getText();
    expect(headerText).toBe("Choose Address");

    const noAddress = await browser.$(
      `//android.widget.TextView[@resource-id="com.snapecab_stag.customer:id/tvEmptyAddress"]`
    );
    // const noAddressText = await noAddress.getText();
    // expect(noAddressText).toBe("No Addresses Found");

    //  const noAddress = await customerBrowser.$('id=com.test.customer:id/tvNoAddress');
    const container = await browser.$(
      "id=com.snapecab_stag.customer:id/clContainer"
    );

    const noAddressText = await noAddress.getText().catch(() => "");
    const containerExists = await container.isExisting();

    expect(noAddressText === "No Addresses Found" || containerExists).toBe(
      true
    );

    await browser.pause(2000); // Wait for 5 seconds before proceeding
    await browser.$('//android.widget.Button[@text="Add New Address"]').click();

    await browser
      .$(
        `//android.widget.ImageView[@resource-id="com.snapecab_stag.customer:id/ivCurrentLocationMarker"]`
      )
      .waitForDisplayed();
    async function drag(
      fromX: number,
      fromY: number,
      deltaX: number,
      deltaY: number
    ) {
      const toX = fromX + deltaX;
      const toY = fromY + deltaY;

      await browser.performActions([
        {
          type: "pointer",
          id: "finger1",
          parameters: { pointerType: "touch" },
          actions: [
            { type: "pointerMove", duration: 0, x: fromX, y: fromY },
            { type: "pointerDown", button: 0 },
            { type: "pause", duration: 300 },
            { type: "pointerMove", duration: 500, x: toX, y: toY },
            { type: "pointerUp", button: 0 },
          ],
        },
      ]);

      await browser.releaseActions(); // release the pointer
    }
    const randomDistance = 200 + Math.floor(Math.random() * 300); // 200–500 px
    const directionX = Math.random() < 0.5 ? -1 : 1;
    const directionY = Math.random() < 0.5 ? -1 : 1;

    const deltaX = randomDistance * directionX;
    const deltaY = randomDistance * directionY;

    await drag(800, 1000, deltaX, deltaY);
    await browser.pause(2000);
    await browser.$('//android.widget.Button[@text="Done"]').click();

    const radioButtonElements = await browser.$$(
      "//android.widget.RadioButton"
    );

    // Convert ChainablePromiseArray to actual resolved WebdriverIO elements
    const radioButtons: WebdriverIO.Element[] = [];
    for (const el of radioButtonElements) {
      radioButtons.push(await el);
    }

    if (radioButtons.length === 0) {
      throw new Error("No radio buttons found");
    }

    const randomIndex = Math.floor(Math.random() * radioButtons.length);
    await radioButtons[randomIndex].click();

    await browser.$('//android.widget.Button[@text="Saved Addresses"]').click();
    await browser
      .$("id=com.snapecab_stag.customer:id/tvName")
      .waitForDisplayed();
    await browser.$('//android.widget.TextView[@text="Done"]'); //get t ext of label
    await browser.$('//android.widget.TextView[@text="Default"]'); //get t ext Default
  },

  async deleteAddress(browser: Browser) {
    //   await browser
    //   .$(
    //     '(//android.widget.ImageView[@resource-id="com.snapecab_stag.customer:id/ivDeleteAddress"])[1]'
    //   )
    //   .click();
    // await browser.$("id=android:id/alertTitle").waitForDisplayed();

    // const alert = await browser.$(
    //   `//android.widget.TextView[@resource-id="android:id/message"]`
    // );
    // const alertText = await alert.getText();
    // expect(alertText).toBe("Are you sure you want to delete this address?");
    // await browser
    //   .$('//android.widget.Button[@resource-id="android:id/button1"]')
    //   .click();
    // await browser.pause(3000);

    // Get all delete icons

    const deleteButtons = await browser.$$(
      '//android.widget.ImageView[@resource-id="com.snapecab_stag.customer:id/ivDeleteAddress"]'
    );

    if ((await deleteButtons.length) === 0) {
      throw new Error("No delete buttons found.");
    }

    const lastDeleteButton = deleteButtons[(await deleteButtons.length) - 1]; // ✅ last = newly added
    await lastDeleteButton.click();

    await browser.$("id=android:id/alertTitle").waitForDisplayed();

    const alert = await browser.$(
      `//android.widget.TextView[@resource-id="android:id/message"]`
    );
    const alertText = await alert.getText();
    expect(alertText).toBe("Are you sure you want to delete this address?");

    await browser
      .$('//android.widget.Button[@resource-id="android:id/button1"]')
      .click();

    await browser.pause(3000);
  },
};
