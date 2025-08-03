/**
 * Closes the WebDriver instance if it exists.
 */
export async function tearDown(driver) {
  if (!driver) return;

  try {
    await driver.quit();
    console.log('Browser closed successfully.');
  } catch (err) {
    console.error('Failed to close the browser:', err);
  }
}
