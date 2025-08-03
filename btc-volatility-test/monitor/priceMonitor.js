import Decimal from 'decimal.js';
import { percentDifference, calculateAverage } from '../utils/priceUtils.js';

console.log('[monitorPrice] module loaded');

/**
 * Monitors the price over time and detects significant deviations.
 *
 * @param {Function} getPriceFn - Async function that returns a Decimal price
 * @param {Object} options
 * @param {number} options.minutes - Monitoring duration in minutes
 * @param {number} options.intervalSec - Interval between reads in seconds
 * @param {Function} [options.waitFn] - Optional async wait function
 * @param {number} [options.threshold=2] - Threshold for single reading deviation (%)
 * @param {number} [options.avgThreshold=1] - Threshold for average price deviation (%)
 */
export async function monitorPrice(getPriceFn, {
  minutes,
  intervalSec = 10,
  waitFn = null,
  threshold = 2,
  avgThreshold = 1,
}) {
  const totalReads = Math.floor((minutes * 60) / intervalSec);
  const prices = [];

  console.log(`\n Monitoring for ${minutes} minute(s), every ${intervalSec} sec`);

  const initialPrice = new Decimal(await getPriceFn());
  console.log(`Initial price: $${initialPrice.toFixed(3)}`);

  for (let i = 0; i < totalReads; i++) {
    const currentPrice = new Decimal(await getPriceFn());
    prices.push(currentPrice);

    const deviation = percentDifference(currentPrice, initialPrice);
    console.log(`[${i + 1}] Price: $${currentPrice.toFixed(2)} | Deviation: ${deviation.toFixed(2)}%`);

    if (deviation.greaterThan(threshold)) {
      console.warn(` Price deviation exceeded ${threshold}%`);
    }

    if (i < totalReads - 1 && waitFn) {
      await waitFn(intervalSec);
    }
  }

  const average = calculateAverage(prices);
  const avgDeviation = percentDifference(average, initialPrice);

  console.log(` Average price: $${average.toFixed(2)} | Avg deviation: ${avgDeviation.toFixed(2)}%`);

  if (avgDeviation.greaterThan(avgThreshold)) {
    console.warn(` Average price deviation exceeded ${avgThreshold}%`);
  } else {
    console.log(` Average price is stable (within ${avgThreshold}%)`);
  }
}
