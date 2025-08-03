// pages/BasePage.js
import { until } from 'selenium-webdriver';
import { AppConfig } from '../config/appConfig.js';

export class BasePage {
  constructor(driver) {
    this.driver = driver;
  }

  async pollForCondition(conditionFn, timeout = AppConfig.timeout, interval = AppConfig.pollInterval, retries = AppConfig.retries) {
    const start = Date.now();
    let lastError;
    while (Date.now() - start < timeout) {
      try {
        const result = await conditionFn();
        if (result) return result;
      } catch (err) {
        lastError = err;
        if (err.name === 'StaleElementReferenceError' && retries > 0) {
          retries--;
          continue;
        }
      }
      await new Promise((r) => setTimeout(r, interval));
    }
    throw lastError || new Error('Condition not met within timeout');
  }

  async waitForElement(locator, timeout = AppConfig.timeout) {
    return this.pollForCondition(() => this.driver.findElement(locator), timeout);
  }

  async waitForVisible(locator, timeout = AppConfig.timeout) {
    return this.pollForCondition(async () => {
      const element = await this.driver.findElement(locator);
      const visible = await element.isDisplayed();
      return visible ? element : null;
    }, timeout);
  }

  async click(locator, timeout = AppConfig.timeout) {
    const element = await this.waitForVisible(locator, timeout);
    await element.click();
  }

  async getText(locator, timeout = AppConfig.timeout) {
    const element = await this.waitForVisible(locator, timeout);
    return element.getText();
  }
}