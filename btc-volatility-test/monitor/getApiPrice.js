import { API_URL, QUOTE_PATH } from '../common/urls.js';
import { CURRENCY } from '../common/currency.js';
import Decimal from 'decimal.js';
import * as cheerio from 'cheerio';

/**
 * Fetches the price from Google Finance by parsing the HTML.
 */
export async function getApiPrice() {
  const currencyPair = `${CURRENCY.BTC}-${CURRENCY.USD}`;
  const url = `${API_URL}${QUOTE_PATH}${currencyPair}?hl=en`;

  const html = await fetch(url).then((res) => res.text());
  const $ = cheerio.load(html);

  const selector = $(`div[data-source='${CURRENCY.BTC}'] div span`).first();
  const priceText = selector.text();

  if (!priceText) {
    throw new Error('Price element not found in HTML response.');
  }

  const cleaned = priceText.replace(/[^0-9.]/g, '');
  const price = new Decimal(cleaned);

  if (price.isNaN()) {
    throw new Error(`Failed to parse price: "${priceText}"`);
  }

  return price;
}