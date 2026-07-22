import { Page } from '@playwright/test';
import { Logger } from './logger';

/**
 * Screenshot helper for managing screenshots during tests
 */
export class ScreenshotHelper {
  /**
   * Take a screenshot with a descriptive name
   * @param page - Playwright page object
   * @param name - Description name for the screenshot
   */
  static async takeScreenshot(page: Page, name: string): Promise<void> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const screenshotName = `${timestamp}-${name}.png`;
    
    try {
      await page.screenshot({
        path: `test-results/screenshots/${screenshotName}`,
        fullPage: true,
      });
      Logger.info(`Screenshot taken: ${screenshotName}`);
    } catch (error) {
      Logger.error(`Failed to take screenshot: ${error}`);
    }
  }

  /**
   * Take screenshot of specific element
   * @param page - Playwright page object
   * @param selector - Element selector
   * @param name - Description name for the screenshot
   */
  static async takeElementScreenshot(
    page: Page,
    selector: string,
    name: string
  ): Promise<void> {
    try {
      const element = await page.$(selector);
      if (element) {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const screenshotName = `${timestamp}-${name}.png`;
        
        await element.screenshot({
          path: `test-results/screenshots/${screenshotName}`,
        });
        Logger.info(`Element screenshot taken: ${screenshotName}`);
      }
    } catch (error) {
      Logger.error(`Failed to take element screenshot: ${error}`);
    }
  }

  /**
   * Compare visual regression (basic)
   * Note: Requires toHaveScreenshot() matcher in test
   */
  static getScreenshotName(testName: string): string {
    return testName.replace(/\s+/g, '-').toLowerCase();
  }
}
