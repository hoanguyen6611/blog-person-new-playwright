import { Page, expect } from '@playwright/test';
import { Logger } from '@utils/logger';
import { ScreenshotHelper } from '@utils/screenshot-helper';
import { EXPECTED_DATA } from '@data/test-data';

/**
 * Enhanced Base Page class with retry logic and error handling
 */
export class BasePageEnhanced {
  protected page: Page;
  protected maxRetries = 3;
  protected retryDelay = 1000; // ms

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Retry action with exponential backoff
   * @param action - Async action to retry
   * @param maxRetries - Maximum number of retries
   * @param delayMs - Initial delay in ms
   */
  async retryAction<T>(
    action: () => Promise<T>,
    maxRetries: number = this.maxRetries,
    delayMs: number = this.retryDelay
  ): Promise<T> {
    for (let i = 0; i < maxRetries; i++) {
      try {
        Logger.debug(`Attempt ${i + 1}/${maxRetries}`);
        const result = await action();
        return result;
      } catch (error) {
        if (i === maxRetries - 1) {
          Logger.error(`Action failed after ${maxRetries} attempts: ${error}`);
          throw error;
        }
        const delay = delayMs * Math.pow(2, i); // Exponential backoff
        Logger.warn(`Retrying after ${delay}ms... (Attempt ${i + 1}/${maxRetries})`);
        await this.page.waitForTimeout(delay);
      }
    }
    throw new Error(`Failed to execute action after ${maxRetries} attempts`);
  }

  /**
   * Navigate with retry
   * @param url - URL to navigate to
   */
  async gotoWithRetry(url: string): Promise<void> {
    await this.retryAction(
      async () => {
        Logger.info(`Navigating to: ${url}`);
        await this.page.goto(url, { waitUntil: 'networkidle' });
        await this.page.waitForLoadState('networkidle');
      },
      this.maxRetries
    );
  }

  /**
   * Wait for element with retry
   * @param selector - Element selector or locator
   * @param timeout - Timeout in ms
   */
  async waitForElementWithRetry(selector: string, timeout: number = 10000): Promise<void> {
    await this.retryAction(
      async () => {
        await this.page.waitForSelector(selector, { state: 'visible', timeout });
      },
      3
    );
  }

  /**
   * Click element with retry
   * @param selector - Element selector
   */
  async clickWithRetry(selector: string): Promise<void> {
    await this.retryAction(
      async () => {
        const element = this.page.locator(selector);
        await element.waitFor({ state: 'visible', timeout: 10000 });
        await element.click();
      },
      this.maxRetries
    );
  }

  /**
   * Fill input with retry
   * @param selector - Element selector
   * @param text - Text to fill
   */
  async fillWithRetry(selector: string, text: string): Promise<void> {
    await this.retryAction(
      async () => {
        const element = this.page.locator(selector);
        await element.waitFor({ state: 'visible' });
        await element.fill(text);
      },
      this.maxRetries
    );
  }

  /**
   * Get element text with retry
   * @param selector - Element selector
   */
  async getElementTextWithRetry(selector: string): Promise<string> {
    return await this.retryAction(
      async () => {
        const text = await this.page.locator(selector).textContent();
        return text || '';
      },
      this.maxRetries
    );
  }

  /**
   * Wait for page ready with retry
   */
  async waitForPageReadyWithRetry(): Promise<void> {
    await this.retryAction(
      async () => {
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.waitForLoadState('networkidle');
      },
      this.maxRetries
    );
  }

  /**
   * Measure page load time
   */
  async measurePageLoadTime(): Promise<number> {
    const startTime = performance.now();
    await this.waitForPageReadyWithRetry();
    return performance.now() - startTime;
  }

  /**
   * Navigate to URL
   */
  async goto(url: string): Promise<void> {
    Logger.info(`Navigating to: ${url}`);
    await this.page.goto(url, { waitUntil: 'networkidle' });
  }

  /**
   * Wait for page to be ready
   */
  async waitForPageReady(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get current URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Verify URL contains specific text
   */
  async verifyUrlContains(expectedUrlPart: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(expectedUrlPart));
    Logger.info(`URL verified to contain: ${expectedUrlPart}`);
  }

  /**
   * Get page title
   */
  async getPageTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Verify page title
   */
  async verifyPageTitle(expectedTitle: string): Promise<void> {
    const actualTitle = await this.getPageTitle();
    expect(actualTitle).toBe(expectedTitle);
    Logger.info(`Page title verified: ${actualTitle}`);
  }

  /**
   * Get console errors
   */
  async getConsoleErrors(): Promise<string[]> {
    const errors: string[] = [];

    this.page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        const isAcceptable = EXPECTED_DATA.CONSOLE_ERROR_ALLOWLIST?.some((allowedError) =>
          text.includes(allowedError)
        );
        if (!isAcceptable) {
          errors.push(text);
        }
      }
    });

    return errors;
  }

  /**
   * Verify no console errors
   */
  async verifyNoConsoleErrors(): Promise<void> {
    const errors = await this.getConsoleErrors();
    if (errors.length > 0) {
      Logger.warn(`Console errors detected: ${errors.join(', ')}`);
    }
    expect(errors.length).toBe(0);
  }

  /**
   * Wait for element visible
   */
  async waitForElementVisible(selector: string, timeout: number = 10000): Promise<void> {
    await this.page.waitForSelector(selector, { state: 'visible', timeout });
  }

  /**
   * Wait for element hidden
   */
  async waitForElementHidden(selector: string, timeout: number = 10000): Promise<void> {
    await this.page.waitForSelector(selector, { state: 'hidden', timeout });
  }

  /**
   * Check if element visible
   */
  async isElementVisible(selector: string): Promise<boolean> {
    try {
      await this.waitForElementVisible(selector, 3000);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get element text
   */
  async getElementText(selector: string): Promise<string> {
    return (await this.page.locator(selector).textContent()) || '';
  }

  /**
   * Wait for URL change
   */
  async waitForUrlChange(urlPattern: RegExp): Promise<void> {
    await this.page.waitForURL(urlPattern);
  }

  /**
   * Reload page
   */
  async reloadPage(): Promise<void> {
    Logger.info('Reloading page');
    await this.page.reload({ waitUntil: 'networkidle' });
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(name: string): Promise<void> {
    await ScreenshotHelper.takeScreenshot(this.page, name);
  }

  /**
   * Open in new tab
   */
  async openInNewTab(selector: string): Promise<Page> {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.page.click(selector),
    ]);
    await newPage.waitForLoadState('networkidle');
    return newPage;
  }

  /**
   * Go back
   */
  async goBack(): Promise<void> {
    Logger.info('Going back in browser history');
    await this.page.goBack({ waitUntil: 'networkidle' });
  }

  /**
   * Go forward
   */
  async goForward(): Promise<void> {
    Logger.info('Going forward in browser history');
    await this.page.goForward({ waitUntil: 'networkidle' });
  }

  /**
   * Handle alert
   */
  async handleAlert(callback: (message: string) => void): Promise<void> {
    this.page.once('dialog', (dialog) => {
      callback(dialog.message());
      dialog.dismiss();
    });
  }

  /**
   * Get network response
   */
  async waitForNetworkResponse(urlPattern: RegExp | string): Promise<string | null> {
    const response = await this.page.waitForResponse((response) => {
      if (typeof urlPattern === 'string') {
        return response.url().includes(urlPattern);
      }
      return urlPattern.test(response.url());
    });
    return await response.text();
  }
}
