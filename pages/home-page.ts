import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';
import { HeaderComponent } from './components/header-component';
import { FooterComponent } from './components/footer-component';
import { Logger } from '@utils/logger';

/**
 * Home Page Object
 */
export class HomePage extends BasePage {
  readonly header: HeaderComponent;
  readonly footer: FooterComponent;

  // Page-specific locators
  readonly mainHeading: Locator;
  readonly subHeading: Locator;
  readonly startWritingButton: Locator;
  readonly exploreCategoriesHeading: Locator;
  readonly featuredPostsSection: Locator;
  readonly recentPostsSection: Locator;
  readonly loadingText: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.footer = new FooterComponent(page);

    // Page locators
    this.mainHeading = page.getByRole('heading', { level: 1, name: /Transform ideas into impact/i });
    this.subHeading = page.locator('text=/Share your insights, inspire others/i');
    this.startWritingButton = page.getByRole('button', { name: /Start Writing/i });
    this.exploreCategoriesHeading = page.getByRole('heading', { level: 2, name: /Explore Categories/i });
    this.featuredPostsSection = page.locator('text=/Featured Posts/');
    this.recentPostsSection = page.locator('text=/Recent Posts/');
    this.loadingText = page.locator('text=/Loading.../');
  }

  /**
   * Open home page
   */
  async open(): Promise<void> {
    Logger.info('Opening home page');
    await this.goto('/');
  }

  /**
   * Verify home page is loaded
   */
  async verifyPageLoaded(): Promise<void> {
    Logger.info('Verifying home page is loaded');
    await this.header.verifyHeaderVisible();
    await this.mainHeading.waitFor({ state: 'visible' });
    await this.footer.verifyFooterVisible();
  }

  /**
   * Verify main heading is visible
   */
  async verifyMainHeading(): Promise<void> {
    Logger.info('Verifying main heading');
    await this.mainHeading.waitFor({ state: 'visible' });
  }

  /**
   * Verify sub heading is visible
   */
  async verifySubHeading(): Promise<void> {
    Logger.info('Verifying sub heading');
    await this.subHeading.waitFor({ state: 'visible' });
  }

  /**
   * Click Start Writing button
   */
  async clickStartWriting(): Promise<void> {
    Logger.info('Clicking Start Writing button');
    await this.startWritingButton.click();
  }

  /**
   * Verify Explore Categories heading is visible
   */
  async verifyExploreCategoriesHeading(): Promise<void> {
    Logger.info('Verifying Explore Categories heading');
    await this.exploreCategoriesHeading.waitFor({ state: 'visible' });
  }

  /**
   * Verify Featured Posts section is visible
   */
  async verifyFeaturedPostsSection(): Promise<void> {
    Logger.info('Verifying Featured Posts section');
    await this.featuredPostsSection.waitFor({ state: 'visible' });
  }

  /**
   * Verify Recent Posts section is visible
   */
  async verifyRecentPostsSection(): Promise<void> {
    Logger.info('Verifying Recent Posts section');
    await this.recentPostsSection.waitFor({ state: 'visible' });
  }

  /**
   * Wait for featured posts to load
   */
  async waitForFeaturedPostsToLoad(): Promise<void> {
    Logger.info('Waiting for featured posts to load');
    // Wait for loading text to disappear
    await this.page.waitForFunction(
      () => {
        const featuredSection = document.evaluate(
          "//heading[contains(text(), 'Featured Posts')]/following-sibling::*",
          document,
          null,
          XPathResult.FIRST_ORDERED_NODE_TYPE,
          null
        ).singleNodeValue;
        return !featuredSection?.textContent?.includes('Loading');
      },
      { timeout: 15000 }
    );
  }

  /**
   * Wait for recent posts to load
   */
  async waitForRecentPostsToLoad(): Promise<void> {
    Logger.info('Waiting for recent posts to load');
    // Wait for loading text to disappear
    await this.page.waitForFunction(
      () => {
        const recentSection = document.evaluate(
          "//heading[contains(text(), 'Recent Posts')]/following-sibling::*",
          document,
          null,
          XPathResult.FIRST_ORDERED_NODE_TYPE,
          null
        ).singleNodeValue;
        return !recentSection?.textContent?.includes('Loading');
      },
      { timeout: 15000 }
    );
  }

  /**
   * Get count of featured posts
   */
  async getFeaturedPostsCount(): Promise<number> {
    Logger.info('Getting featured posts count');
    await this.waitForFeaturedPostsToLoad();
    const postCards = await this.page.locator('[class*="featured"]').locator('[class*="post"], article').count();
    return postCards;
  }

  /**
   * Get count of recent posts
   */
  async getRecentPostsCount(): Promise<number> {
    Logger.info('Getting recent posts count');
    await this.waitForRecentPostsToLoad();
    const postCards = await this.page.locator('[class*="recent"]').locator('[class*="post"], article').count();
    return postCards;
  }

  /**
   * Click on first recent post
   */
  async clickFirstRecentPost(): Promise<void> {
    Logger.info('Clicking on first recent post');
    await this.page.locator('article').first().click();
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
