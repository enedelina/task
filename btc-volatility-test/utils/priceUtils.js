import Decimal from 'decimal.js';

export function percentDifference(a, b) {
  const A = new Decimal(a);
  const B = new Decimal(b);
  return A.minus(B).abs().dividedBy(B).times(100);
}

export function calculateAverage(prices) {
  const total = prices.reduce((acc, val) => acc.plus(val), new Decimal(0));
  return total.dividedBy(prices.length);
}
