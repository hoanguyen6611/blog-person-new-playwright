import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base-page';
import { Logger } from '@utils/logger';

/**
 * Footer Component - shared across all pages
 */
export class FooterComponent extends BasePage {
  // Locators
  readonly footer: Locator;
  readonly footerAboutLink: Locator;
  readonly footerContactLink: Locator;
  readonly footerPrivacyLink: Locator;
  readonly facebookLink: Locator;
  readonly linkedinLink: Locator;
  readonly githubLink: Locator;
  readonly copyrightText: Locator;

  constructor(page: Page) {
    super(page);
    
    // Footer locators
    this.footer = page.locator('footer');
    this.footerAboutLink = page.getByRole('link', { name: /About/i }).last();
    this.footerContactLink = page.getByRole('link', { name: /Contact/i });
    this.footerPrivacyLink = page.getByRole('link', { name: /Privacy Policy/i });
    this.facebookLink = page.getByRole('link', { name: /facebook/i });
    this.linkedinLink = page.getByRole('link', { name: /linkedin/i });
    this.githubLink = page.getByRole('link', { name: /github/i });
    this.copyrightText = page.locator('footer').locator('text=/© 2026 Blog Person/');
  }

  /**
   * Verify footer is visible
   */
  async verifyFooterVisible(): Promise<void> {
    Logger.info('Verifying footer is visible');
    await this.footer.waitFor({ state: 'visible' });
  }

  /**
   * Click footer About link
   */
  async clickAbout(): Promise<void> {
    Logger.info('Clicking About link in footer');
    await this.footerAboutLink.click();
  }

  /**
   * Click footer Contact link
   */
  async clickContact(): Promise<void> {
    Logger.info('Clicking Contact link in footer');
    await this.footerContactLink.click();
  }

  /**
   * Click footer Privacy Policy link
   */
  async clickPrivacy(): Promise<void> {
    Logger.info('Clicking Privacy Policy link in footer');
    await this.footerPrivacyLink.click();
  }

  /**
   * Click Facebook link
   */
  async clickFacebook(): Promise<Page> {
    Logger.info('Clicking Facebook link');
    return this.openInNewTab(`a[href*="facebook"]`);
  }

  /**
   * Click LinkedIn link
   */
  async clickLinkedIn(): Promise<Page> {
    Logger.info('Clicking LinkedIn link');
    return this.openInNewTab(`a[href*="linkedin"]`);
  }

  /**
   * Click GitHub link
   */
  async clickGitHub(): Promise<Page> {
    Logger.info('Clicking GitHub link');
    return this.openInNewTab(`a[href*="github"]`);
  }

  /**
   * Verify copyright text
   */
  async verifyCopyrightText(): Promise<void> {
    Logger.info('Verifying copyright text');
    await this.copyrightText.waitFor({ state: 'visible' });
  }

  /**
   * Verify all footer links are visible
   */
  async verifyAllFooterLinksVisible(): Promise<void> {
    Logger.info('Verifying all footer links are visible');
    await this.footerAboutLink.waitFor({ state: 'visible' });
    await this.footerContactLink.waitFor({ state: 'visible' });
    await this.footerPrivacyLink.waitFor({ state: 'visible' });
  }

  /**
   * Verify all social links are visible
   */
  async verifyAllSocialLinksVisible(): Promise<void> {
    Logger.info('Verifying all social links are visible');
    await this.facebookLink.waitFor({ state: 'visible' });
    await this.linkedinLink.waitFor({ state: 'visible' });
    await this.githubLink.waitFor({ state: 'visible' });
  }
}
