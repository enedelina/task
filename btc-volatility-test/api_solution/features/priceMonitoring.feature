@api
Feature: API test _ BTC Price Volatility

  Background:
    Given I set the price collection interval to 10 seconds

  Scenario Outline: Average BTC price should not vary by more than 1%
    Given I set the duration to <minutes> minutes
    When I collect BTC-USD prices
    Then the average BTC-USD API price should not vary by more than 1%

    Examples:
      | minutes |
      | 1       |
      | 3       |
      | 5       |

  Scenario Outline: No BTC price should vary by more than 2%
    Given I set the duration to <minutes> minutes
    When I collect BTC-USD prices
    Then no BTC-USD API price should vary by more than 2%

    Examples:
      | minutes |
      | 1       |
      | 3       |
      | 5       |
