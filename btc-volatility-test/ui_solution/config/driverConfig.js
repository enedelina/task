// config/driver.js
import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import { AppConfig } from './appConfig.js';

export async function createDriver() {
  const options = new chrome.Options()
    .addArguments(`--lang=${AppConfig.language}`)
    .addArguments(`--log-level=3`)
    .addArguments(`--no-sandbox`)
    .addArguments(`--window-size=1920,1080`)
    .addArguments(`--disable-dev-shm-usage`)
    .addArguments(`--disable-logging`)
    .addArguments(`--incognito`);

  if (AppConfig.headless) {
    options.addArguments(
      '--headless=new',
      '--disable-gpu'
    );
  }

  return await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .build();
}
