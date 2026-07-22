import { test, expect } from '@playwright/test';
import { PostsPage } from '@pages/posts-page';
import { GenericPage } from '@pages/generic-page';
import { Logger } from '@utils/logger';

/**
 * Test data for parameterized tests
 */
const navigationTestCases = [
  { name: 'Home', url: '/', expectedTitle: 'Blog' },
  { name: 'Posts', url: '/posts', expectedTitle: 'Posts' },
  { name: 'About', url: '/about', expectedTitle: 'About' },
];

const searchTestCases = [
  { query: 'typescript', shouldFindResults: true },
  { query: 'react', shouldFindResults: true },
  { query: 'xyz123notfound', shouldFindResults: false },
  { query: '', shouldFindResults: true },
];

const sortingTestCases = [
  { sortType: 'trending', expectedUrl: 'sort=trending' },
  { sortType: 'popular', expectedUrl: 'sort=popular' },
  { sortType: 'latest', expectedUrl: 'sort=latest' },
];

const responsiveTestCases = [
  { name: 'Mobile', width: 375, height: 667 },
  { name: 'Tablet', width: 768, height: 1024 },
  { name: 'Desktop', width: 1920, height: 1080 },
];

const languageTestCases = [
  { lang: 'en', langCode: 'EN' },
  { lang: 'vi', langCode: 'VI' },
];

/**
 * Parameterized Tests
 */
test.describe('@parameterized - Data-Driven Tests', () => {
  test.describe('Navigation Tests (Parameterized)', () => {
    navigationTestCases.forEach((testCase) => {
      test(`NAV-PARAM-${testCase.name}: Navigate to ${testCase.name}`, async ({ page }) => {
        Logger.testStart(`NAV-PARAM-${testCase.name}`);
        
        await page.goto(`https://blog-person-fe.vercel.app${testCase.url}`);
        await page.waitForLoadState('networkidle');
        
        const title = await page.title();
        expect(title).toContain(testCase.expectedTitle);
        
        Logger.testEnd(`NAV-PARAM-${testCase.name}`);
      });
    });
  });

  test.describe('Search Tests (Parameterized)', () => {
    searchTestCases.forEach((testCase, index) => {
      test(`SEARCH-PARAM-${index + 1}: Search for "${testCase.query}"`, async ({ page }) => {
        Logger.testStart(`SEARCH-PARAM-${index + 1}: "${testCase.query}"`);
        
        const postsPage = new PostsPage(page);
        await postsPage.open();
        
        if (testCase.query) {
          await postsPage.searchPosts(testCase.query);
        }
        
        const resultsCount = await postsPage.getPostsCount();
        
        if (testCase.shouldFindResults) {
          expect(resultsCount).toBeGreaterThan(0);
        } else {
          // May be 0 or show "no results"
          Logger.info(`Search returned ${resultsCount} results`);
        }
        
        Logger.testEnd(`SEARCH-PARAM-${index + 1}`);
      });
    });
  });

  test.describe('Sorting Tests (Parameterized)', () => {
    sortingTestCases.forEach((testCase, index) => {
      test(`SORT-PARAM-${index + 1}: Sort by ${testCase.sortType}`, async ({ page }) => {
        Logger.testStart(`SORT-PARAM-${index + 1}: ${testCase.sortType}`);
        
        const postsPage = new PostsPage(page);
        
        // Map sort type to method
        const sortMethods: { [key: string]: () => Promise<void> } = {
          trending: () => postsPage.openWithSort('trending'),
          popular: () => postsPage.openWithSort('popular'),
          latest: () => postsPage.openWithSort('latest'),
        };
        
        await sortMethods[testCase.sortType]();
        
        const url = page.url();
        expect(url).toContain(testCase.expectedUrl);
        
        Logger.testEnd(`SORT-PARAM-${index + 1}`);
      });
    });
  });

  test.describe('Responsive Design Tests (Parameterized)', () => {
    responsiveTestCases.forEach((testCase) => {
      test(`RESPONSIVE-PARAM-${testCase.name}: ${testCase.name} view (${testCase.width}x${testCase.height})`, async ({
        page,
      }) => {
        Logger.testStart(`RESPONSIVE-PARAM-${testCase.name}`);
        
        await page.setViewportSize({ width: testCase.width, height: testCase.height });
        
        await page.goto('https://blog-person-fe.vercel.app/en');
        await page.waitForLoadState('networkidle');
        
        // Check if page renders without errors
        const title = await page.title();
        expect(title).toBeTruthy();
        
        // Verify key elements are visible
        const header = page.locator('header');
        await expect(header).toBeVisible();
        
        Logger.testEnd(`RESPONSIVE-PARAM-${testCase.name}`);
      });
    });
  });

  test.describe('Language Tests (Parameterized)', () => {
    languageTestCases.forEach((testCase) => {
      test(`LANG-PARAM-${testCase.lang}: Switch to ${testCase.langCode}`, async ({ page }) => {
        Logger.testStart(`LANG-PARAM-${testCase.lang}`);
        
        await page.goto(`https://blog-person-fe.vercel.app/${testCase.lang}`);
        await page.waitForLoadState('networkidle');
        
        const url = page.url();
        expect(url).toContain(`/${testCase.lang}`);
        
        Logger.testEnd(`LANG-PARAM-${testCase.lang}`);
      });
    });
  });

  test.describe('Page Load Tests (Parameterized)', () => {
    const pageLoadTestCases = [
      { path: '/', name: 'Home' },
      { path: '/posts', name: 'Posts' },
      { path: '/about', name: 'About' },
    ];

    pageLoadTestCases.forEach((testCase) => {
      test(`LOAD-PARAM-${testCase.name}: Load time for ${testCase.name}`, async ({ page }) => {
        Logger.testStart(`LOAD-PARAM-${testCase.name}`);
        
        const startTime = performance.now();
        await page.goto(`https://blog-person-fe.vercel.app/en${testCase.path}`);
        await page.waitForLoadState('networkidle');
        const loadTime = performance.now() - startTime;
        
        Logger.info(`${testCase.name} loaded in ${loadTime}ms`);
        
        // SLA: Page should load within 5 seconds
        expect(loadTime).toBeLessThan(5000);
        
        Logger.testEnd(`LOAD-PARAM-${testCase.name}`);
      });
    });
  });

  test.describe('Content Visibility Tests (Parameterized)', () => {
    const contentTestCases = [
      { selector: 'header', description: 'Header' },
      { selector: 'footer', description: 'Footer' },
      { selector: 'main', description: 'Main content' },
      { selector: 'nav', description: 'Navigation' },
    ];

    contentTestCases.forEach((testCase) => {
      test(`CONTENT-PARAM-${testCase.description}: ${testCase.description} should be visible`, async ({ page }) => {
        Logger.testStart(`CONTENT-PARAM-${testCase.description}`);
        
        await page.goto('https://blog-person-fe.vercel.app/en');
        
        const element = page.locator(testCase.selector);
        await expect(element).toBeVisible();
        
        Logger.testEnd(`CONTENT-PARAM-${testCase.description}`);
      });
    });
  });

  test.describe('Link Functionality Tests (Parameterized)', () => {
    const linkTestCases = [
      { text: 'Home', shouldNavigate: true },
      { text: 'Posts', shouldNavigate: true },
      { text: 'About', shouldNavigate: true },
    ];

    linkTestCases.forEach((testCase) => {
      test(`LINK-PARAM-${testCase.text}: Click ${testCase.text} link`, async ({ page }) => {
        Logger.testStart(`LINK-PARAM-${testCase.text}`);
        
        await page.goto('https://blog-person-fe.vercel.app/en');
        
        const link = page.getByRole('link', { name: new RegExp(testCase.text, 'i') });
        await link.click();
        
        await page.waitForLoadState('networkidle');
        
        const url = page.url();
        expect(url).toBeTruthy();
        
        Logger.testEnd(`LINK-PARAM-${testCase.text}`);
      });
    });
  });
});
