import { createDriver } from './config/driverConfig.js';
import { AppConfig } from './config/appConfig.js';
import { GoogleFinancePage } from './pages/googleFinancePage.js';
import { CookieBanner } from './pages/cookieBanner.js';
import { monitorPrice } from '../monitor/priceMonitor.js';
import { init as initUI, getUIPrice, page as uiPage } from '../monitor/getUIPrice.js';
import { CURRENCY } from '../common/currency.js';
import { tearDown } from './config/tearDown.js';

class PriceMonitorTest {
  async setup() {
    console.log(`Starting test (headless=${AppConfig.headless})`);
    this.driver = await createDriver();
    this.page = new GoogleFinancePage(this.driver, CURRENCY.BTC, CURRENCY.USD);
    this.cookie = new CookieBanner(this.driver);
    initUI(this.driver); // Initialize getUIPrice
  }

  async openAndAcceptCookies() {
    await this.page.open();
    await this.cookie.acceptIfVisible();
  }

  async monitorAtIntervals() {
    const intervals = [1, 3, 5];
    const intervalSec = 10;

    for (const minutes of intervals) {
      console.log(`\n Monitoring for ${minutes} minute(s)...`);
      await monitorPrice(getUIPrice, {
        minutes,
        intervalSec,
        waitFn: (s) => uiPage.driver.sleep(s * 1000),
      });
    }
  }

  async cleanup() {
    await tearDown(this.driver);
  }

  async execute() {
    try {
      await this.setup();
      await this.openAndAcceptCookies();
      await this.monitorAtIntervals();
    } catch (err) {
      console.error('Error during test execution:', err);
    } finally {
      await this.cleanup();
    }
  }
}

new PriceMonitorTest().execute();