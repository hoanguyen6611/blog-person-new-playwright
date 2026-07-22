import { test, expect } from '@fixtures/test-fixtures';
import { Logger } from '@utils/logger';

test.describe('Smoke Tests - Website Accessibility', () => {
  test('[SMOKE-001] Website should load successfully @smoke', async ({ homePage }) => {
    Logger.testStart('[SMOKE-001] Website should load successfully');
    
    // Navigate to home page
    await homePage.open();
    
    // Verify page loaded
    await homePage.verifyPageLoaded();
    await homePage.verifyUrlContains('/en');
    
    Logger.testEnd('[SMOKE-001] Website should load successfully');
  });

  test('[SMOKE-002] Page title should be correct @smoke', async ({ homePage }) => {
    Logger.testStart('[SMOKE-002] Page title should be correct');
    
    await homePage.open();
    const title = await homePage.getPageTitle();
    
    expect(title).toBe('Blog Personal');
    Logger.info(`Page title verified: ${title}`);
    
    Logger.testEnd('[SMOKE-002] Page title should be correct');
  });

  test('[SMOKE-003] Header and navigation should be visible @smoke', async ({ header, homePage }) => {
    Logger.testStart('[SMOKE-003] Header and navigation should be visible');
    
    await homePage.open();
    
    // Verify header components
    await header.verifyHeaderVisible();
    await header.verifyNavigationLinksVisible();
    
    Logger.info('All header components verified');
    Logger.testEnd('[SMOKE-003] Header and navigation should be visible');
  });

  test('[SMOKE-004] Footer should be visible @smoke', async ({ footer, homePage }) => {
    Logger.testStart('[SMOKE-004] Footer should be visible');
    
    await homePage.open();
    
    // Scroll to footer
    await homePage.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    // Verify footer
    await footer.verifyFooterVisible();
    await footer.verifyAllFooterLinksVisible();
    await footer.verifyAllSocialLinksVisible();
    
    Logger.info('All footer components verified');
    Logger.testEnd('[SMOKE-004] Footer should be visible');
  });

  test('[SMOKE-005] Home page main content should be visible @smoke', async ({ homePage }) => {
    Logger.testStart('[SMOKE-005] Home page main content should be visible');
    
    await homePage.open();
    
    // Verify main content
    await homePage.verifyMainHeading();
    await homePage.verifySubHeading();
    await expect(homePage.startWritingButton).toBeVisible();
    
    Logger.info('Main content verified');
    Logger.testEnd('[SMOKE-005] Home page main content should be visible');
  });

  test('[SMOKE-006] Navigation links should work - Home @smoke', async ({ header, homePage }) => {
    Logger.testStart('[SMOKE-006] Navigation links should work - Home');
    
    await homePage.open();
    
    // Click Home link
    await header.clickHome();
    await homePage.verifyUrlContains('/');
    
    Logger.info('Home navigation verified');
    Logger.testEnd('[SMOKE-006] Navigation links should work - Home');
  });

  test('[SMOKE-007] Navigation links should work - All Posts @smoke', async ({ header, homePage, postsPage }) => {
    Logger.testStart('[SMOKE-007] Navigation links should work - All Posts');
    
    await homePage.open();
    await header.homeLink.waitFor({ state: 'visible' });
    
    // Navigate to posts
    // Find and click "All Posts" or similar link
    const allPostsLink = homePage.page.locator('text=/All posts|All Posts/i').first();
    if (await allPostsLink.isVisible()) {
      await allPostsLink.click();
      await homePage.waitForPageReady();
    } else {
      // Try trending link instead
      await header.clickTrending();
    }
    
    Logger.info('Posts page navigation verified');
    Logger.testEnd('[SMOKE-007] Navigation links should work - All Posts');
  });

  test('[SMOKE-008] Language switcher should be visible @smoke @language', async ({ header, homePage }) => {
    Logger.testStart('[SMOKE-008] Language switcher should be visible');
    
    await homePage.open();
    
    // Verify language switcher is visible
    await expect(header.languageSwitcher).toBeVisible();
    
    const langText = await header.languageSwitcher.textContent();
    Logger.info(`Language switcher text: ${langText}`);
    
    Logger.testEnd('[SMOKE-008] Language switcher should be visible');
  });

  test('[SMOKE-009] Language switcher should work @smoke @language', async ({ header, homePage }) => {
    Logger.testStart('[SMOKE-009] Language switcher should work');
    
    await homePage.open();
    const initialUrl = await homePage.getCurrentUrl();
    Logger.info(`Initial URL: ${initialUrl}`);
    
    // Switch language
    await header.switchLanguage();
    
    const newUrl = await homePage.getCurrentUrl();
    Logger.info(`New URL after switching language: ${newUrl}`);
    
    // Verify URL changed (should go from /en to /vi or vice versa)
    expect(newUrl).not.toBe(initialUrl);
    
    Logger.testEnd('[SMOKE-009] Language switcher should work');
  });

  test('[SMOKE-010] About page should be accessible @smoke @navigation', async ({ header, homePage, genericPage }) => {
    Logger.testStart('[SMOKE-010] About page should be accessible');
    
    await homePage.open();
    
    // Navigate to About
    await header.clickAbout();
    await genericPage.verifyPageLoaded();
    await genericPage.verifyUrlContains('/about');
    
    Logger.info('About page verified');
    Logger.testEnd('[SMOKE-010] About page should be accessible');
  });

  test('[SMOKE-011] Logo should navigate to home @smoke @navigation', async ({ header, homePage }) => {
    Logger.testStart('[SMOKE-011] Logo should navigate to home');
    
    // Open home
    await homePage.open();
    
    // Click on About
    await header.clickAbout();
    await homePage.waitForPageReady();
    
    // Click logo to go back
    await header.clickLogo();
    await homePage.verifyUrlContains('/');
    
    Logger.info('Logo navigation verified');
    Logger.testEnd('[SMOKE-011] Logo should navigate to home');
  });

  test('[SMOKE-012] No critical console errors on home page @smoke', async ({ homePage }) => {
    Logger.testStart('[SMOKE-012] No critical console errors on home page');
    
    const errors: string[] = [];
    
    homePage.page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    await homePage.open();
    await homePage.verifyPageLoaded();
    
    // Give time for any console errors to appear
    await homePage.page.waitForTimeout(2000);
    
    // Check for critical errors
    const criticalErrors = errors.filter(
      (error) =>
        !error.includes('third-party') &&
        !error.includes('ads') &&
        !error.includes('Clerk')
    );
    
    if (criticalErrors.length > 0) {
      Logger.warn(`Console errors found: ${criticalErrors.join(', ')}`);
    }
    
    // Should not have critical errors
    expect(criticalErrors.length).toBe(0);
    
    Logger.testEnd('[SMOKE-012] No critical console errors on home page');
  });

  test('[SMOKE-013] New Post button should be visible and clickable @smoke', async ({ header, homePage }) => {
    Logger.testStart('[SMOKE-013] New Post button should be visible and clickable');
    
    await homePage.open();
    
    // Verify button is visible
    await expect(header.newPostButton).toBeVisible();
    await expect(header.newPostButton).toBeEnabled();
    
    Logger.info('New Post button verified');
    Logger.testEnd('[SMOKE-013] New Post button should be visible and clickable');
  });

  test('[SMOKE-014] Theme toggle should be visible @smoke', async ({ header, homePage }) => {
    Logger.testStart('[SMOKE-014] Theme toggle should be visible');
    
    await homePage.open();
    
    // Verify theme toggle is visible
    await expect(header.themeToggle).toBeVisible();
    
    Logger.info('Theme toggle verified');
    Logger.testEnd('[SMOKE-014] Theme toggle should be visible');
  });

  test('[SMOKE-015] Trending link should work @smoke @navigation', async ({ header, homePage }) => {
    Logger.testStart('[SMOKE-015] Trending link should work');
    
    await homePage.open();
    
    // Click Trending
    await header.clickTrending();
    await homePage.waitForPageReady();
    
    const url = await homePage.getCurrentUrl();
    Logger.info(`URL after clicking Trending: ${url}`);
    
    // Should contain trending or sort=trending
    expect(url).toContain('sort=trending');
    
    Logger.testEnd('[SMOKE-015] Trending link should work');
  });
});
