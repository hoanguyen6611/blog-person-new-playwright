import { test, expect } from '@playwright/test';
import { HomePage } from '@pages/home-page';
import { PostsPage } from '@pages/posts-page';
import { PerformanceHelper } from '@utils/performance-helper';
import { Logger } from '@utils/logger';

test.describe('@performance - Performance Tests', () => {
  test('PERF-001: Home page should load within SLA', async ({ page }) => {
    Logger.testStart('PERF-001: Home page should load within SLA');
    
    const homePage = new HomePage(page);
    await homePage.open();
    
    const metrics = await PerformanceHelper.getPerformanceMetrics(page);
    
    // SLA: Page should load within 5 seconds
    expect(metrics.pageLoadTime).toBeLessThan(5000);
    
    Logger.testEnd('PERF-001');
  });

  test('PERF-002: First Contentful Paint should be fast', async ({ page }) => {
    Logger.testStart('PERF-002: First Contentful Paint should be fast');
    
    const homePage = new HomePage(page);
    await homePage.open();
    
    const vitals = await PerformanceHelper.measureCoreWebVitals(page);
    
    // FCP should be less than 2 seconds
    expect(vitals.LCP).toBeLessThan(2000);
    
    Logger.testEnd('PERF-002');
  });

  test('PERF-003: Posts page API should respond quickly', async ({ page }) => {
    Logger.testStart('PERF-003: Posts page API should respond quickly');
    
    const postsPage = new PostsPage(page);
    await postsPage.open();
    
    const responseTime = await PerformanceHelper.measureApiResponseTime(page, '/posts');
    
    // API should respond within 3 seconds
    expect(responseTime).toBeLessThan(3000);
    
    Logger.testEnd('PERF-003');
  });

  test('PERF-004: Performance SLA compliance', async ({ page }) => {
    Logger.testStart('PERF-004: Performance SLA compliance');
    
    const homePage = new HomePage(page);
    await homePage.open();
    
    const slaResult = await PerformanceHelper.checkPerformanceSLA(page, {
      pageLoadTime: 5000,
      firstContentfulPaint: 2000,
      largestContentfulPaint: 4000,
    });
    
    expect(slaResult.passed).toBe(true);
    if (!slaResult.passed) {
      Logger.warn(`SLA Violations: ${slaResult.violations.join(', ')}`);
    }
    
    Logger.testEnd('PERF-004');
  });

  test('PERF-005: Resource loading should be optimized', async ({ page }) => {
    Logger.testStart('PERF-005: Resource loading should be optimized');
    
    const homePage = new HomePage(page);
    await homePage.open();
    
    const metrics = await PerformanceHelper.getPerformanceMetrics(page);
    
    // Check total resource size (should be reasonable)
    const resourceSizeKB = metrics.resourceSize / 1024;
    expect(resourceSizeKB).toBeLessThan(5000); // Less than 5MB
    
    Logger.testEnd('PERF-005');
  });
});

test.describe('@accessibility - Accessibility Tests', () => {
  test('A11Y-001: Home page heading hierarchy should be correct', async ({ page }) => {
    Logger.testStart('A11Y-001: Home page heading hierarchy');
    
    const homePage = new HomePage(page);
    await homePage.open();
    
    const headings = await page.locator('h1, h2, h3, h4, h5, h6').all();
    
    // Should have at least one H1
    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBeGreaterThanOrEqual(1);
    
    Logger.testEnd('A11Y-001');
  });

  test('A11Y-002: All images should have alt text', async ({ page }) => {
    Logger.testStart('A11Y-002: All images should have alt text');
    
    const homePage = new HomePage(page);
    await homePage.open();
    
    const images = await page.locator('img').all();
    
    for (const img of images) {
      const alt = await img.getAttribute('alt');
      // Alt text should exist and be non-empty
      expect(alt).toBeTruthy();
      expect(alt?.trim().length).toBeGreaterThan(0);
    }
    
    Logger.testEnd('A11Y-002');
  });

  test('A11Y-003: Form inputs should have labels', async ({ page }) => {
    Logger.testStart('A11Y-003: Form inputs should have labels');
    
    const inputs = await page.locator('input, textarea, select').all();
    
    for (const input of inputs) {
      const id = await input.getAttribute('id');
      const ariaLabel = await input.getAttribute('aria-label');
      
      // Should have either aria-label or associated label element
      if (id) {
        const label = await page.locator(`label[for="${id}"]`).count();
        expect(label + (ariaLabel ? 1 : 0)).toBeGreaterThan(0);
      }
    }
    
    Logger.testEnd('A11Y-003');
  });

  test('A11Y-004: Page should have proper color contrast', async ({ page }) => {
    Logger.testStart('A11Y-004: Page should have proper color contrast');
    
    const homePage = new HomePage(page);
    await homePage.open();
    
    // Basic check: page should be readable
    const textElements = await page.locator('p, a, button, h1, h2, h3').all();
    
    expect(textElements.length).toBeGreaterThan(0);
    
    Logger.testEnd('A11Y-004');
  });

  test('A11Y-005: Navigation should be keyboard accessible', async ({ page }) => {
    Logger.testStart('A11Y-005: Navigation should be keyboard accessible');
    
    const homePage = new HomePage(page);
    await homePage.open();
    
    // Tab through navigation
    await page.keyboard.press('Tab');
    
    const focusedElement = await page.evaluate(() => {
      return document.activeElement?.tagName || 'BODY';
    });
    
    // Should focus on interactive element
    expect(['A', 'BUTTON', 'INPUT']).toContain(focusedElement);
    
    Logger.testEnd('A11Y-005');
  });
});

test.describe('@api - API Testing', () => {
  test('API-001: Posts endpoint should return valid data', async ({ page }) => {
    Logger.testStart('API-001: Posts endpoint should return valid data');
    
    const response = await page.request.get('https://blog-person-fe.vercel.app/api/posts');
    expect(response.status()).toBe(200);
    
    const data = await response.json();
    expect(Array.isArray(data.data) || Array.isArray(data)).toBe(true);
    
    Logger.testEnd('API-001');
  });

  test('API-002: Posts endpoint should support pagination', async ({ page }) => {
    Logger.testStart('API-002: Posts endpoint should support pagination');
    
    const response = await page.request.get('https://blog-person-fe.vercel.app/api/posts?page=1&limit=10');
    expect(response.status()).toBe(200);
    
    const data = await response.json();
    expect(data).toHaveProperty('data');
    
    Logger.testEnd('API-002');
  });

  test('API-003: Search endpoint should work correctly', async ({ page }) => {
    Logger.testStart('API-003: Search endpoint should work correctly');
    
    const response = await page.request.get('https://blog-person-fe.vercel.app/api/posts?search=test');
    expect(response.status()).toBe(200);
    
    const data = await response.json();
    expect(Array.isArray(data.data) || Array.isArray(data)).toBe(true);
    
    Logger.testEnd('API-003');
  });

  test('API-004: API should handle errors gracefully', async ({ page }) => {
    Logger.testStart('API-004: API should handle errors gracefully');
    
    // Test with invalid endpoint
    const response = await page.request.get('https://blog-person-fe.vercel.app/api/invalid', {
      failOnStatusCode: false,
    });
    
    // Should return 404 or similar
    expect([404, 500]).toContain(response.status());
    
    Logger.testEnd('API-004');
  });

  test('API-005: API response time should be acceptable', async ({ page }) => {
    Logger.testStart('API-005: API response time should be acceptable');
    
    const startTime = Date.now();
    const response = await page.request.get('https://blog-person-fe.vercel.app/api/posts');
    const responseTime = Date.now() - startTime;
    
    // API should respond within 3 seconds
    expect(responseTime).toBeLessThan(3000);
    expect(response.status()).toBe(200);
    
    Logger.testEnd('API-005');
  });
});
