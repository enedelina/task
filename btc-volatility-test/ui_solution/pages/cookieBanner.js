import { By, until } from 'selenium-webdriver';
import { AppConfig } from '../config/appConfig.js';

export class CookieBanner {
  constructor(driver) {
    this.driver = driver;

    this.locators = {
      acceptButton: By.xpath("//button[.//span[contains(text(), 'Accept all') or contains(text(), 'Приемане на всички')]]")
    };
  }

  async acceptIfVisible(timeout = AppConfig.timeout) {
    try {
      const btn = await this.driver.wait(
        until.elementLocated(this.locators.acceptButton),
        timeout
      );
      await this.driver.wait(until.elementIsVisible(btn), timeout);
      await btn.click();
      console.log('Cookie banner accepted.');
    } catch {
      console.log('Cookie banner not shown or already accepted.');
    }
  }
}