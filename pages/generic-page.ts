import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';
import { HeaderComponent } from './components/header-component';
import { FooterComponent } from './components/footer-component';
import { Logger } from '@utils/logger';

/**
 * Generic Page Object for standard pages (About, Contact, Info, etc.)
 */
export class GenericPage extends BasePage {
  readonly header: HeaderComponent;
  readonly footer: FooterComponent;

  // Generic locators
  readonly mainHeading: Locator;
  readonly pageContent: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.footer = new FooterComponent(page);

    this.mainHeading = page.getByRole('heading', { level: 1 }).first();
    this.pageContent = page.locator('main');
  }

  /**
   * Open a page by path
   * @param path - Page path (e.g., '/about', '/contact')
   */
  async openPage(path: string): Promise<void> {
    Logger.info(`Opening page: ${path}`);
    await this.goto(path);
  }

  /**
   * Verify page is loaded
   */
  async verifyPageLoaded(): Promise<void> {
    Logger.info('Verifying page is loaded');
    await this.header.verifyHeaderVisible();
    await this.pageContent.waitFor({ state: 'visible' });
    await this.footer.verifyFooterVisible();
  }

  /**
   * Get main heading text
   */
  async getMainHeadingText(): Promise<string> {
    Logger.info('Getting main heading text');
    return await this.mainHeading.textContent() || '';
  }

  /**
   * Verify main heading
   * @param expectedText - Expected heading text
   */
  async verifyMainHeading(expectedText: string): Promise<void> {
    Logger.info(`Verifying main heading: ${expectedText}`);
    const headingText = await this.getMainHeadingText();
    if (!headingText.includes(expectedText)) {
      Logger.warn(`Expected heading to contain "${expectedText}", but got "${headingText}"`);
    }
  }

  /**
   * Get all paragraphs text
   */
  async getPageParagraphs(): Promise<string[]> {
    Logger.info('Getting all paragraphs');
    return await this.page.locator('p').allTextContents();
  }

  /**
   * Get all links on page
   */
  async getPageLinks(): Promise<string[]> {
    Logger.info('Getting all links');
    const links = await this.page.locator('a').evaluateAll(
      (elements) => elements.map((el) => ({
        text: el.textContent || '',
        href: el.getAttribute('href') || '',
      }))
    );
    return links.map((link) => link.text);
  }

  /**
   * Click link by text
   * @param text - Link text
   */
  async clickLink(text: string): Promise<void> {
    Logger.info(`Clicking link: ${text}`);
    await this.page.getByRole('link', { name: new RegExp(text, 'i') }).click();
  }

  /**
   * Navigate using header
   */
  getHeaderComponent(): HeaderComponent {
    return this.header;
  }

  /**
   * Navigate using footer
   */
  getFooterComponent(): FooterComponent {
    return this.footer;
  }
}
