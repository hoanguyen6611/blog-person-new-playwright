import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base-page';
import { Logger } from '@utils/logger';

/**
 * Header Component - shared across all pages
 */
export class HeaderComponent extends BasePage {
  // Locators
  readonly logoLink: Locator;
  readonly menuButton: Locator;
  readonly navMenu: Locator;
  readonly homeLink: Locator;
  readonly trendingLink: Locator;
  readonly popularLink: Locator;
  readonly aboutLink: Locator;
  readonly cmsLink: Locator;
  readonly infoLink: Locator;
  readonly newPostButton: Locator;
  readonly languageSwitcher: Locator;
  readonly themeToggle: Locator;

  constructor(page: Page) {
    super(page);
    
    // Main navigation
    this.logoLink = page.getByRole('link', { name: /Logo|huyhoa/i });
    this.menuButton = page.getByRole('button', { name: '☰' });
    this.navMenu = page.locator('nav');
    
    // Navigation links
    this.homeLink = page.getByRole('link', { name: /^Home$/i });
    this.trendingLink = page.getByRole('link', { name: /Trending/i });
    this.popularLink = page.getByRole('link', { name: /Most Popular/i });
    this.aboutLink = page.getByRole('link', { name: /About/i });
    this.cmsLink = page.getByRole('link', { name: /^CMS$/i });
    this.infoLink = page.getByRole('link', { name: /Information/i });
    
    // Buttons and controls
    this.newPostButton = page.getByRole('button', { name: /✍️ New Post/i });
    this.languageSwitcher = page.getByRole('link', { name: /EN → VN|VN → EN/i });
    this.themeToggle = page.getByRole('button', { name: /🌙|☀️/i });
  }

  /**
   * Click logo to go home
   */
  async clickLogo(): Promise<void> {
    Logger.info('Clicking logo to go home');
    await this.logoLink.click();
  }

  /**
   * Click on Home navigation link
   */
  async clickHome(): Promise<void> {
    Logger.info('Clicking Home link');
    await this.homeLink.click();
  }

  /**
   * Click on Trending navigation link
   */
  async clickTrending(): Promise<void> {
    Logger.info('Clicking Trending link');
    await this.trendingLink.click();
  }

  /**
   * Click on Most Popular navigation link
   */
  async clickPopular(): Promise<void> {
    Logger.info('Clicking Most Popular link');
    await this.popularLink.click();
  }

  /**
   * Click on About navigation link
   */
  async clickAbout(): Promise<void> {
    Logger.info('Clicking About link');
    await this.aboutLink.click();
  }

  /**
   * Click on CMS navigation link
   */
  async clickCMS(): Promise<void> {
    Logger.info('Clicking CMS link');
    await this.cmsLink.click();
  }

  /**
   * Click on Information navigation link
   */
  async clickInfo(): Promise<void> {
    Logger.info('Clicking Information link');
    await this.infoLink.click();
  }

  /**
   * Click New Post button
   */
  async clickNewPost(): Promise<void> {
    Logger.info('Clicking New Post button');
    await this.newPostButton.click();
  }

  /**
   * Switch language
   */
  async switchLanguage(): Promise<void> {
    Logger.info('Switching language');
    await this.languageSwitcher.click();
    // Wait for language to change
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Toggle theme
   */
  async toggleTheme(): Promise<void> {
    Logger.info('Toggling theme');
    await this.themeToggle.click();
  }

  /**
   * Verify header is visible
   */
  async verifyHeaderVisible(): Promise<void> {
    Logger.info('Verifying header is visible');
    await this.navMenu.waitFor({ state: 'visible' });
  }

  /**
   * Verify navigation links are visible
   */
  async verifyNavigationLinksVisible(): Promise<void> {
    Logger.info('Verifying navigation links are visible');
    await this.homeLink.waitFor({ state: 'visible' });
    await this.trendingLink.waitFor({ state: 'visible' });
    await this.popularLink.waitFor({ state: 'visible' });
    await this.aboutLink.waitFor({ state: 'visible' });
  }

  /**
   * Get current page URL
   */
  async getCurrentPage(): Promise<string> {
    return this.getCurrentUrl();
  }

  /**
   * Click mobile menu button
   */
  async clickMobileMenu(): Promise<void> {
    const isVisible = await this.menuButton.isVisible();
    if (isVisible) {
      Logger.info('Clicking mobile menu button');
      await this.menuButton.click();
    }
  }
}
