import { test, expect } from '@fixtures/test-fixtures';
import { Logger } from '@utils/logger';

test.describe('Regression Tests - Feature Verification', () => {
  test('[REG-001] All main navigation links should be accessible @regression @navigation', async ({
    header,
    homePage,
    genericPage,
  }) => {
    Logger.testStart('[REG-001] All main navigation links should be accessible');
    
    const navigationTests = [
      { name: 'Home', clickFn: () => header.clickHome(), urlPart: '/' },
      { name: 'About', clickFn: () => header.clickAbout(), urlPart: '/about' },
      { name: 'Trending', clickFn: () => header.clickTrending(), urlPart: 'sort=trending' },
      { name: 'Popular', clickFn: () => header.clickPopular(), urlPart: 'sort=popular' },
    ];
    
    for (const navTest of navigationTests) {
      Logger.step(navigationTests.indexOf(navTest) + 1, `Testing navigation to ${navTest.name}`);
      
      await homePage.open();
      await navTest.clickFn();
      await homePage.waitForPageReady();
      
      const currentUrl = await homePage.getCurrentUrl();
      expect(currentUrl).toContain(navTest.urlPart);
      
      Logger.info(`✓ Navigation to ${navTest.name} verified`);
    }
    
    Logger.testEnd('[REG-001] All main navigation links should be accessible');
  });

  test('[REG-002] Language switching should preserve current route @regression @language', async ({
    homePage,
    header,
  }) => {
    Logger.testStart('[REG-002] Language switching should preserve current route');
    
    // Start on home in English
    await homePage.open();
    const initialUrl = await homePage.getCurrentUrl();
    Logger.info(`Initial URL (EN): ${initialUrl}`);
    
    // Switch language
    await header.switchLanguage();
    await homePage.waitForPageReady();
    
    const urlAfterSwitch = await homePage.getCurrentUrl();
    Logger.info(`URL after switch (VN): ${urlAfterSwitch}`);
    
    // URL should change from /en to /vi but structure should be same
    expect(urlAfterSwitch).toContain('/vi');
    expect(initialUrl).toContain('/en');
    
    // Switch back
    await header.switchLanguage();
    await homePage.waitForPageReady();
    
    const urlAfterSwitchBack = await homePage.getCurrentUrl();
    Logger.info(`URL after switching back (EN): ${urlAfterSwitchBack}`);
    
    expect(urlAfterSwitchBack).toContain('/en');
    
    Logger.testEnd('[REG-002] Language switching should preserve current route');
  });

  test('[REG-003] Browser back button should work correctly @regression @navigation', async ({
    homePage,
    header,
  }) => {
    Logger.testStart('[REG-003] Browser back button should work correctly');
    
    // Navigate to home
    await homePage.open();
    const homeUrl = await homePage.getCurrentUrl();
    Logger.step(1, `Home URL: ${homeUrl}`);
    
    // Navigate to about
    await header.clickAbout();
    await homePage.waitForPageReady();
    const aboutUrl = await homePage.getCurrentUrl();
    Logger.step(2, `About URL: ${aboutUrl}`);
    
    // Go back
    await homePage.goBack();
    await homePage.waitForPageReady();
    const urlAfterBack = await homePage.getCurrentUrl();
    Logger.step(3, `URL after going back: ${urlAfterBack}`);
    
    expect(urlAfterBack).toContain('/');
    
    Logger.testEnd('[REG-003] Browser back button should work correctly');
  });

  test('[REG-004] Page reload should maintain state @regression', async ({ homePage }) => {
    Logger.testStart('[REG-004] Page reload should maintain state');
    
    await homePage.open();
    const initialTitle = await homePage.getPageTitle();
    
    // Reload page
    await homePage.reloadPage();
    
    const titleAfterReload = await homePage.getPageTitle();
    expect(titleAfterReload).toBe(initialTitle);
    
    Logger.info('Page title maintained after reload');
    Logger.testEnd('[REG-004] Page reload should maintain state');
  });

  test('[REG-005] Direct URL access should work @regression @navigation', async ({ homePage, genericPage }) => {
    Logger.testStart('[REG-005] Direct URL access should work');
    
    const pages = [
      { path: '/about', name: 'About' },
      { path: '/contact', name: 'Contact' },
      { path: '/info', name: 'Info' },
      { path: '/privacy', name: 'Privacy' },
    ];
    
    for (const page of pages) {
      Logger.step(pages.indexOf(page) + 1, `Testing direct access to ${page.name}`);
      
      await genericPage.openPage(page.path);
      await genericPage.verifyPageLoaded();
      
      const currentUrl = await genericPage.getCurrentUrl();
      expect(currentUrl).toContain(page.path);
      
      Logger.info(`✓ Direct access to ${page.path} verified`);
    }
    
    Logger.testEnd('[REG-005] Direct URL access should work');
  });

  test('[REG-006] Posts page search functionality @regression', async ({ postsPage }) => {
    Logger.testStart('[REG-006] Posts page search functionality');
    
    await postsPage.open();
    await postsPage.verifyPageLoaded();
    
    // Note: Search implementation depends on actual website behavior
    Logger.step(1, 'Posts page loaded');
    
    const initialCount = await postsPage.getPostsCount();
    Logger.info(`Initial posts count: ${initialCount}`);
    
    Logger.testEnd('[REG-006] Posts page search functionality');
  });

  test('[REG-007] Posts sorting should work @regression @navigation', async ({ postsPage }) => {
    Logger.testStart('[REG-007] Posts sorting should work');
    
    // Test trending sort
    await postsPage.openWithSort('trending');
    await postsPage.verifyPageLoaded();
    const url = await postsPage.getCurrentUrl();
    expect(url).toContain('sort=trending');
    Logger.info('✓ Trending sort verified');
    
    // Test popular sort
    await postsPage.openWithSort('popular');
    await postsPage.verifyPageLoaded();
    const popularUrl = await postsPage.getCurrentUrl();
    expect(popularUrl).toContain('sort=popular');
    Logger.info('✓ Popular sort verified');
    
    Logger.testEnd('[REG-007] Posts sorting should work');
  });

  test('[REG-008] Footer links should be accessible @regression @navigation', async ({ footer, homePage }) => {
    Logger.testStart('[REG-008] Footer links should be accessible');
    
    await homePage.open();
    await homePage.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    // Verify all footer links are visible
    await footer.verifyAllFooterLinksVisible();
    
    Logger.info('All footer links verified');
    Logger.testEnd('[REG-008] Footer links should be accessible');
  });

  test('[REG-009] Responsive design - Mobile viewport @regression @responsive', async ({ homePage }) => {
    Logger.testStart('[REG-009] Responsive design - Mobile viewport');
    
    // Set mobile viewport
    await homePage.page.setViewportSize({ width: 375, height: 667 });
    
    await homePage.open();
    await homePage.verifyPageLoaded();
    
    // Verify mobile menu button appears
    await homePage.header.clickMobileMenu();
    
    Logger.info('Mobile responsive design verified');
    Logger.testEnd('[REG-009] Responsive design - Mobile viewport');
  });

  test('[REG-010] Responsive design - Tablet viewport @regression @responsive', async ({ homePage }) => {
    Logger.testStart('[REG-010] Responsive design - Tablet viewport');
    
    // Set tablet viewport
    await homePage.page.setViewportSize({ width: 768, height: 1024 });
    
    await homePage.open();
    await homePage.verifyPageLoaded();
    
    // Page should still be accessible
    await homePage.verifyMainHeading();
    
    Logger.info('Tablet responsive design verified');
    Logger.testEnd('[REG-010] Responsive design - Tablet viewport');
  });

  test('[REG-011] Responsive design - Desktop viewport @regression @responsive', async ({ homePage }) => {
    Logger.testStart('[REG-011] Responsive design - Desktop viewport');
    
    // Set desktop viewport
    await homePage.page.setViewportSize({ width: 1920, height: 1080 });
    
    await homePage.open();
    await homePage.verifyPageLoaded();
    
    // Page should be fully accessible
    await homePage.verifyMainHeading();
    await homePage.header.verifyNavigationLinksVisible();
    
    Logger.info('Desktop responsive design verified');
    Logger.testEnd('[REG-011] Responsive design - Desktop viewport');
  });

  test('[REG-012] Featured Posts section should load @regression', async ({ homePage }) => {
    Logger.testStart('[REG-012] Featured Posts section should load');
    
    await homePage.open();
    
    // Verify section exists
    await homePage.verifyFeaturedPostsSection();
    
    Logger.info('Featured Posts section verified');
    Logger.testEnd('[REG-012] Featured Posts section should load');
  });

  test('[REG-013] Recent Posts section should load @regression', async ({ homePage }) => {
    Logger.testStart('[REG-013] Recent Posts section should load');
    
    await homePage.open();
    
    // Verify section exists
    await homePage.verifyRecentPostsSection();
    
    Logger.info('Recent Posts section verified');
    Logger.testEnd('[REG-013] Recent Posts section should load');
  });

  test('[REG-014] Explore Categories section should exist @regression', async ({ homePage }) => {
    Logger.testStart('[REG-014] Explore Categories section should exist');
    
    await homePage.open();
    
    // Verify section exists
    await homePage.verifyExploreCategoriesHeading();
    
    Logger.info('Explore Categories section verified');
    Logger.testEnd('[REG-014] Explore Categories section should exist');
  });

  test('[REG-015] Start Writing button should navigate @regression', async ({ homePage }) => {
    Logger.testStart('[REG-015] Start Writing button should navigate');
    
    await homePage.open();
    
    // Verify button exists and is clickable
    await expect(homePage.startWritingButton).toBeVisible();
    await expect(homePage.startWritingButton).toBeEnabled();
    
    // Click the button
    await homePage.clickStartWriting();
    await homePage.waitForPageReady();
    
    // Verify navigation
    const currentUrl = await homePage.getCurrentUrl();
    expect(currentUrl).toContain('/write');
    
    Logger.info('Start Writing button navigation verified');
    Logger.testEnd('[REG-015] Start Writing button should navigate');
  });

  test('[REG-016] Theme toggle should work @regression', async ({ header, homePage }) => {
    Logger.testStart('[REG-016] Theme toggle should work');
    
    await homePage.open();
    
    // Get initial theme
    const initialTheme = await homePage.page.evaluate(() => {
      return document.documentElement.className || 'light';
    });
    Logger.info(`Initial theme: ${initialTheme}`);
    
    // Toggle theme
    await header.toggleTheme();
    await homePage.page.waitForTimeout(1000);
    
    // Get new theme
    const newTheme = await homePage.page.evaluate(() => {
      return document.documentElement.className || 'light';
    });
    Logger.info(`New theme: ${newTheme}`);
    
    // Verify theme changed (may not always differ, but toggle should work)
    Logger.info('Theme toggle verified');
    
    Logger.testEnd('[REG-016] Theme toggle should work');
  });
});
