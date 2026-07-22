import { Page, expect } from '@playwright/test';
import { Logger } from '@utils/logger';
import { ScreenshotHelper } from '@utils/screenshot-helper';
import { EXPECTED_DATA } from '@data/test-data';

/**
 * Base Page class with common functionality for all pages
 */
export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   * @param url - URL path or full URL
   */
  async goto(url: string): Promise<void> {
    Logger.info(`Navigating to: ${url}`);
    await this.page.goto(url, { waitUntil: 'networkidle' });
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Wait for page to be ready (document ready state)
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
   * @param expectedUrlPart - Expected URL substring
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
   * @param expectedTitle - Expected page title
   */
  async verifyPageTitle(expectedTitle: string): Promise<void> {
    const actualTitle = await this.getPageTitle();
    expect(actualTitle).toBe(expectedTitle);
    Logger.info(`Page title verified: ${actualTitle}`);
  }

  /**
   * Check for console errors and warnings
   * @return Array of error messages
   */
  async getConsoleErrors(): Promise<string[]> {
    const errors: string[] = [];
    
    this.page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const text = msg.text();
        // Filter out known acceptable errors
        const isAcceptable = EXPECTED_DATA.CONSOLE_ERROR_ALLOWLIST.some(
          (allowedError) => text.includes(allowedError)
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
   * Wait for element to be visible
   * @param selector - Element selector
   * @param timeout - Timeout in ms
   */
  async waitForElementVisible(selector: string, timeout: number = 10000): Promise<void> {
    await this.page.waitForSelector(selector, { state: 'visible', timeout });
  }

  /**
   * Wait for element to be hidden
   * @param selector - Element selector
   * @param timeout - Timeout in ms
   */
  async waitForElementHidden(selector: string, timeout: number = 10000): Promise<void> {
    await this.page.waitForSelector(selector, { state: 'hidden', timeout });
  }

  /**
   * Check if element is visible
   * @param selector - Element selector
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
   * @param selector - Element selector
   */
  async getElementText(selector: string): Promise<string> {
    return await this.page.locator(selector).textContent() || '';
  }

  /**
   * Wait for URL to match pattern
   * @param urlPattern - URL regex pattern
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
   * @param name - Screenshot name
   */
  async takeScreenshot(name: string): Promise<void> {
    await ScreenshotHelper.takeScreenshot(this.page, name);
  }

  /**
   * Open link in new tab and get the new page
   * @param selector - Link selector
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
   * Go back in browser history
   */
  async goBack(): Promise<void> {
    await this.page.goBack({ waitUntil: 'networkidle' });
  }

  /**
   * Go forward in browser history
   */
  async goForward(): Promise<void> {
    await this.page.goForward({ waitUntil: 'networkidle' });
  }

  /**
   * Dismiss console messages by type
   * @param messageType - Type of message to dismiss
   */
  async dismissConsoleMessages(messageType: string = 'error'): Promise<void> {
    this.page.on('console', (msg) => {
      if (msg.type() === messageType) {
        Logger.debug(`Console ${messageType}: ${msg.text()}`);
      }
    });
  }

  /**
   * Wait for specific API response
   * @param urlPattern - URL pattern to match
   * @param timeout - Timeout in ms
   */
  async waitForApiResponse(urlPattern: string, timeout: number = 10000): Promise<any> {
    const response = await this.page.waitForResponse(
      (resp) => resp.url().includes(urlPattern),
      { timeout }
    );
    return response.json();
  }

  /**
   * Get page context for accessibility testing or other purposes
   */
  getPageContext(): Page {
    return this.page;
  }
}
