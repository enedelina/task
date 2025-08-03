import { By, until } from 'selenium-webdriver';
import { BasePage } from './basePage.js';
import { GOOGLE_URL, QUOTE_PATH } from './../../common/urls.js';
import Decimal from 'decimal.js';

export class GoogleFinancePage extends BasePage {
  constructor(driver, baseCurrency, quoteCurrency) {
    super(driver);
    const currencyPair = `${baseCurrency}-${quoteCurrency}`;
    this.url = `${GOOGLE_URL}${QUOTE_PATH}${currencyPair}`;
  }

  /*
   * Opens the Google Finance page for the specified currency pair.
   */
  async open() {
    await this.driver.get(this.url);
  }

  priceLocator(currency) {
    return By.css(`div[data-source='${currency}'] div span`);
  }

  async getPriceElement(currency) {
    const locator = this.priceLocator(currency);
    return await this.waitForVisible(locator);
  }

  async getPrice(currency) {
    const element = await this.getPriceElement(currency);
    const text = await element.getText();
    return this.#parsePrice(text);
  }

  #parsePrice(text) {
    const cleaned = text.replace(/[^0-9.]/g, '');
    return new Decimal(cleaned);
  }
}