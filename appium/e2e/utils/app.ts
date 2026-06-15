import { remote } from "webdriverio";
import { Capabilities } from "@wdio/types";

class App {
  private driver: WebdriverIO.Browser | undefined;
 
  async init(
    capabilities: Capabilities.WebdriverIOConfig["capabilities"],
    port: number
  ) {
    const appiumOptions: Capabilities.WebdriverIOConfig = {
      hostname: process.env.APPIUM_HOST ?? "127.0.0.1",
      port: port,
      logLevel: "error",
      capabilities: capabilities,
    };
    return await remote(appiumOptions);
  }

  async openPartnerApp() {
    const capabilities: Capabilities.RequestedStandaloneCapabilities = {
      platformName: "Android",
      "appium:automationName": "UiAutomator2",
      "appium:deviceName": "emulator-5554",
      "appium:udid": "emulator-5554",
      //  "appium:deviceName": "192.168.68.122:5555",
      // "appium:udid": "192.168.68.122:5555",
      // "appium:app": process.cwd() + "/app/" + process.env.PARTNER_APP, 
      // "appium:appPackage": process.env.PARTNER_PACKAGE,
      "appium:app": process.cwd() + "/app/" + process.env.APP_NAME, 
      "appium:appPackage": process.env.PACKAGE,
      "appium:autoGrantPermissions": true,
      "appium:appWaitForLaunch": false,
      "appium:newCommandTimeout": 5000,
      "appium:uiautomator2ServerLaunchTimeout": 90000,
      "appium:uiautomator2ServerInstallTimeout": 60000,
      // "appium:unicodeKeyboard": true,
      // "appium:resetKeyboard": true,
    };
    return await this.init(capabilities, 4725);
  }

  async openCustomerApp() {
    const capabilities: Capabilities.RequestedStandaloneCapabilities = {
      platformName: "Android",
      "appium:automationName": "UiAutomator2",
      "appium:deviceName": "192.168.68.132:5555",
      "appium:udid": "192.168.68.132:5555",
      // "appium:deviceName": "emulator-5556",
      // "appium:udid": "emulator-5556",
      "appium:app": process.cwd() + "/app/" + process.env.CUSTOMER_APP,
      "appium:appPackage": process.env.CUSTOMER_PACKAGE,
      "appium:autoGrantPermissions": true,
      "appium:appWaitForLaunch": false,
      "appium:newCommandTimeout": 5000,
      "appium:uiautomator2ServerLaunchTimeout": 90000,
      "appium:uiautomator2ServerInstallTimeout": 60000,
      // "appium:unicodeKeyboard": true,
      // "appium:resetKeyboard": true,
    };
    return await this.init(capabilities, 4723);
  }
}

export { App };
