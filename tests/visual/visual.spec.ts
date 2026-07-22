import { test } from '@playwright/test';
import { HomePage } from '@pages/home-page';
import { PostsPage } from '@pages/posts-page';
import { VisualTestingHelper } from '@utils/visual-testing-helper';
import { Logger } from '@utils/logger';

test.describe('@visual - Visual Regression Tests', () => {
  test.describe('Home Page Visual Tests', () => {
    test('VISUAL-HOME-001: Home page full page snapshot', async ({ page }) => {
      Logger.testStart('VISUAL-HOME-001: Home page full page snapshot');
      
      const homePage = new HomePage(page);
      await homePage.open();
      await homePage.waitForFeaturedPostsToLoad();
      
      await VisualTestingHelper.compareFullPageScreenshot(page, 'home-page-full.png');
      
      Logger.testEnd('VISUAL-HOME-001');
    });

    test('VISUAL-HOME-002: Hero section snapshot', async ({ page }) => {
      Logger.testStart('VISUAL-HOME-002: Hero section snapshot');
      
      const homePage = new HomePage(page);
      await homePage.open();
      
      await VisualTestingHelper.compareElementScreenshot(
        page,
        '[data-testid="hero-section"]',
        'home-hero-section.png'
      );
      
      Logger.testEnd('VISUAL-HOME-002');
    });

    test('VISUAL-HOME-003: Featured posts section snapshot', async ({ page }) => {
      Logger.testStart('VISUAL-HOME-003: Featured posts section snapshot');
      
      const homePage = new HomePage(page);
      await homePage.open();
      await homePage.waitForFeaturedPostsToLoad();
      
      await VisualTestingHelper.compareElementScreenshot(
        page,
        '[data-testid="featured-posts"]',
        'home-featured-posts.png'
      );
      
      Logger.testEnd('VISUAL-HOME-003');
    });

    test('VISUAL-HOME-004: Header component snapshot', async ({ page }) => {
      Logger.testStart('VISUAL-HOME-004: Header component snapshot');
      
      const homePage = new HomePage(page);
      await homePage.open();
      
      await VisualTestingHelper.compareElementScreenshot(
        page,
        'header',
        'header-component.png'
      );
      
      Logger.testEnd('VISUAL-HOME-004');
    });

    test('VISUAL-HOME-005: Footer component snapshot', async ({ page }) => {
      Logger.testStart('VISUAL-HOME-005: Footer component snapshot');
      
      const homePage = new HomePage(page);
      await homePage.open();
      
      await VisualTestingHelper.compareElementScreenshot(
        page,
        'footer',
        'footer-component.png'
      );
      
      Logger.testEnd('VISUAL-HOME-005');
    });
  });

  test.describe('Posts Page Visual Tests', () => {
    test('VISUAL-POSTS-001: Posts page full snapshot', async ({ page }) => {
      Logger.testStart('VISUAL-POSTS-001: Posts page full snapshot');
      
      const postsPage = new PostsPage(page);
      await postsPage.open();
      await page.waitForLoadState('networkidle');
      
      await VisualTestingHelper.compareFullPageScreenshot(page, 'posts-page-full.png');
      
      Logger.testEnd('VISUAL-POSTS-001');
    });

    test('VISUAL-POSTS-002: Post card snapshot', async ({ page }) => {
      Logger.testStart('VISUAL-POSTS-002: Post card snapshot');
      
      const postsPage = new PostsPage(page);
      await postsPage.open();
      await page.waitForLoadState('networkidle');
      
      await VisualTestingHelper.compareElementScreenshot(
        page,
        'article',
        'post-card.png'
      );
      
      Logger.testEnd('VISUAL-POSTS-002');
    });

    test('VISUAL-POSTS-003: Filter section snapshot', async ({ page }) => {
      Logger.testStart('VISUAL-POSTS-003: Filter section snapshot');
      
      const postsPage = new PostsPage(page);
      await postsPage.open();
      
      await VisualTestingHelper.compareElementScreenshot(
        page,
        '[data-testid="filter-section"]',
        'posts-filter-section.png'
      );
      
      Logger.testEnd('VISUAL-POSTS-003');
    });
  });

  test.describe('Responsive Visual Tests', () => {
    test('VISUAL-RESPONSIVE-001: Home page mobile view', async ({ page }) => {
      Logger.testStart('VISUAL-RESPONSIVE-001: Home page mobile view');
      
      await page.setViewportSize({ width: 375, height: 667 });
      
      const homePage = new HomePage(page);
      await homePage.open();
      
      await VisualTestingHelper.compareFullPageScreenshot(page, 'home-mobile.png');
      
      Logger.testEnd('VISUAL-RESPONSIVE-001');
    });

    test('VISUAL-RESPONSIVE-002: Home page tablet view', async ({ page }) => {
      Logger.testStart('VISUAL-RESPONSIVE-002: Home page tablet view');
      
      await page.setViewportSize({ width: 768, height: 1024 });
      
      const homePage = new HomePage(page);
      await homePage.open();
      
      await VisualTestingHelper.compareFullPageScreenshot(page, 'home-tablet.png');
      
      Logger.testEnd('VISUAL-RESPONSIVE-002');
    });

    test('VISUAL-RESPONSIVE-003: Posts page mobile view', async ({ page }) => {
      Logger.testStart('VISUAL-RESPONSIVE-003: Posts page mobile view');
      
      await page.setViewportSize({ width: 375, height: 667 });
      
      const postsPage = new PostsPage(page);
      await postsPage.open();
      
      await VisualTestingHelper.compareFullPageScreenshot(page, 'posts-mobile.png');
      
      Logger.testEnd('VISUAL-RESPONSIVE-003');
    });

    test('VISUAL-RESPONSIVE-004: Theme toggle dark mode', async ({ page }) => {
      Logger.testStart('VISUAL-RESPONSIVE-004: Theme toggle dark mode');
      
      const homePage = new HomePage(page);
      await homePage.open();
      
      // Get header and toggle theme
      const header = homePage.getHeaderComponent();
      await header.toggleTheme();
      
      // Wait for theme transition
      await page.waitForTimeout(500);
      
      await VisualTestingHelper.compareFullPageScreenshot(page, 'home-dark-mode.png');
      
      Logger.testEnd('VISUAL-RESPONSIVE-004');
    });
  });

  test.describe('Component Visual Tests', () => {
    test('VISUAL-COMPONENT-001: Navigation menu snapshot', async ({ page }) => {
      Logger.testStart('VISUAL-COMPONENT-001: Navigation menu snapshot');
      
      const homePage = new HomePage(page);
      await homePage.open();
      
      const header = homePage.getHeaderComponent();
      
      await VisualTestingHelper.compareElementScreenshot(
        page,
        '[data-testid="main-navigation"]',
        'navigation-menu.png'
      );
      
      Logger.testEnd('VISUAL-COMPONENT-001');
    });

    test('VISUAL-COMPONENT-002: CTA button snapshot', async ({ page }) => {
      Logger.testStart('VISUAL-COMPONENT-002: CTA button snapshot');
      
      const homePage = new HomePage(page);
      await homePage.open();
      
      await VisualTestingHelper.compareElementScreenshot(
        page,
        '[data-testid="hero-cta-button"]',
        'cta-button.png'
      );
      
      Logger.testEnd('VISUAL-COMPONENT-002');
    });

    test('VISUAL-COMPONENT-003: Post card with image', async ({ page }) => {
      Logger.testStart('VISUAL-COMPONENT-003: Post card with image');
      
      const postsPage = new PostsPage(page);
      await postsPage.open();
      await page.waitForLoadState('networkidle');
      
      const firstPost = page.locator('article').first();
      
      await VisualTestingHelper.compareElementScreenshot(
        page,
        'article',
        'post-card-full.png'
      );
      
      Logger.testEnd('VISUAL-COMPONENT-003');
    });
  });
});
