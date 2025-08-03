# BTC Volatility Test (API + UI)

This project monitors the volatility of the BTC-USD currency pair using two strategies: API-based monitoring and UI-based monitoring via Google Finance and Selenium. It periodically collects price data and checks that price deviation remains within defined thresholds.

To get started, install dependencies with `npm install`.

To run the tests:  
• API tests: coding-task\btc-volatility-test> `npm run test:api`  
• UI test: `node ui_solution/priceTest.js`  
• Generate HTML report (API only): `npm run test:cucumber` → output in `reports/api-report.html`

The system is flexible and can be extended to other currency pairs by updating the `CURRENCY` constants and test configuration.

Built with: Node.js, Cucumber.js, Selenium WebDriver, Decimal.js, Mocha, Chai, and @cucumber/html-formatter.