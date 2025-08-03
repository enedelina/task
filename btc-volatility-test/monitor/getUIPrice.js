import { GoogleFinancePage } from '../ui_solution/pages/googleFinancePage.js';
import { CURRENCY } from '../common/currency.js';

let page;

/**
 * Initializes the GoogleFinancePage instance using the provided WebDriver.
 */
export function init(driver) {
  page = new GoogleFinancePage(driver, CURRENCY.BTC, CURRENCY.USD);
}

/**
 * Fetches the currency pair price from the UI.
 */
export async function getUIPrice() {
  if (!page) throw new Error('UI page is not initialized.');
  const price = await page.getPrice(CURRENCY.BTC);
  console.log(`[getUIPrice] Current UI price: $${price.toFixed(2)}`);
  return price;
}

export { page };
