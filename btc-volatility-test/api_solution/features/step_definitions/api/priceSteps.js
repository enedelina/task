import { Given, When, Then, setWorldConstructor } from '@cucumber/cucumber';
import { getApiPrice } from '../../../../monitor/getApiPrice.js';
import Decimal from 'decimal.js';
import assert from 'assert';
import { percentDifference, calculateAverage } from '../../../../utils/priceUtils.js';

class CustomWorld {
  constructor() {
    this.interval = 0;
    this.duration = 0;
    this.prices = [];
    this.initialPrice = null;
    this.averagePrice = null;
  }
}

setWorldConstructor(CustomWorld);

Given('I set the price collection interval to {int} seconds', function (interval) {
  this.interval = interval;
});

Given('I set the duration to {int} minutes', function (duration) {
  this.duration = duration;
});

When('I collect BTC-USD prices', { timeout: 15 * 60 * 1000 }, async function () {
  const collectedPrices = [];

  const getPriceFn = async () => {
    const price = await getApiPrice();
    collectedPrices.push(price);
    return price;
  };

  const waitFn = async (sec) => new Promise(resolve => setTimeout(resolve, sec * 1000));

  const minutes = this.duration;
  const intervalSec = this.interval;
  const totalReads = Math.floor((minutes * 60) / intervalSec);

  const initial = new Decimal(await getPriceFn());
  this.initialPrice = initial;

  for (let i = 0; i < totalReads; i++) {
    const current = new Decimal(await getPriceFn());
    collectedPrices.push(current);

    if (i < totalReads - 1) {
      await waitFn(intervalSec);
    }
  }

  this.prices = collectedPrices;
  this.averagePrice = calculateAverage(collectedPrices);
});

Then('the average BTC-USD API price should not vary by more than 1%', function () {
  const deviation = percentDifference(this.averagePrice, this.initialPrice);
  console.log(`[Then] Average deviation: ${deviation.toFixed(2)}%`);
  assert.ok(
    deviation.lte(1),
    `Average deviation (${deviation.toFixed(2)}%) exceeded 1%`
  );
});

Then('no BTC-USD API price should vary by more than 2%', function () {
  const initial = this.initialPrice;
  const maxDeviation = Decimal.max(
    ...this.prices.map(p =>
      p.minus(initial).abs().div(initial).times(100)
    )
  );

  console.log(`[Then] Max deviation from initial: ${maxDeviation.toFixed(2)}%`);
  assert.ok(
    maxDeviation.lte(2),
    `A price deviated more than 2% (${maxDeviation.toFixed(2)}%)`
  );
});