import { test, expect } from '@playwright/test';
import { HomePage } from '@pages/home-page';
import { AccessibilityHelper } from '@utils/accessibility-helper';
import { Logger } from '@utils/logger';

test.describe('@accessibility - Full Accessibility Test Suite', () => {
  test('A11Y-FULL-001: Generate full accessibility report', async ({ page }) => {
    Logger.testStart('A11Y-FULL-001: Generate full accessibility report');
    
    const homePage = new HomePage(page);
    await homePage.open();
    
    const report = await AccessibilityHelper.generateA11yReport(page);
    
    // Check report structure
    expect(report).toHaveProperty('ariaLabels');
    expect(report).toHaveProperty('colorContrast');
    expect(report).toHaveProperty('headingHierarchy');
    expect(report).toHaveProperty('formLabels');
    expect(report).toHaveProperty('imageAltText');
    
    Logger.info(`Accessibility Report:
      - ARIA Labels issues: ${report.ariaLabels.length}
      - Heading Hierarchy issues: ${report.headingHierarchy.length}
      - Form Labels: ${report.formLabels.withLabels}/${report.formLabels.totalInputs}
      - Image Alt Text: ${report.imageAltText.withAlt}/${report.imageAltText.total}`);
    
    Logger.testEnd('A11Y-FULL-001');
  });

  test('A11Y-FULL-002: Check heading hierarchy compliance', async ({ page }) => {
    Logger.testStart('A11Y-FULL-002: Check heading hierarchy compliance');
    
    const homePage = new HomePage(page);
    await homePage.open();
    
    const issues = await AccessibilityHelper.checkHeadingHierarchy(page);
    
    // Should not have major heading skips
    expect(issues.length).toBeLessThan(3);
    
    Logger.testEnd('A11Y-FULL-002');
  });

  test('A11Y-FULL-003: Verify form labels on all inputs', async ({ page }) => {
    Logger.testStart('A11Y-FULL-003: Verify form labels on all inputs');
    
    const homePage = new HomePage(page);
    await homePage.open();
    
    const result = await AccessibilityHelper.checkFormLabels(page);
    
    // All inputs should have labels
    if (result.totalInputs > 0) {
      const labelCoverage = result.withLabels / result.totalInputs;
      expect(labelCoverage).toBeGreaterThanOrEqual(0.8); // At least 80% coverage
    }
    
    Logger.testEnd('A11Y-FULL-003');
  });

  test('A11Y-FULL-004: Verify image alt text coverage', async ({ page }) => {
    Logger.testStart('A11Y-FULL-004: Verify image alt text coverage');
    
    const homePage = new HomePage(page);
    await homePage.open();
    
    const result = await AccessibilityHelper.checkImageAltText(page);
    
    // All images should have alt text
    if (result.total > 0) {
      const altTextCoverage = result.withAlt / result.total;
      expect(altTextCoverage).toBe(1); // 100% coverage
    }
    
    Logger.testEnd('A11Y-FULL-004');
  });

  test('A11Y-FULL-005: Check ARIA labels on interactive elements', async ({ page }) => {
    Logger.testStart('A11Y-FULL-005: Check ARIA labels on interactive elements');
    
    const homePage = new HomePage(page);
    await homePage.open();
    
    const missingLabels = await AccessibilityHelper.checkAriaLabels(page);
    
    // Should have minimal missing labels
    expect(missingLabels.length).toBeLessThan(5);
    
    Logger.testEnd('A11Y-FULL-005');
  });

  test('A11Y-FULL-006: Verify color contrast ratios', async ({ page }) => {
    Logger.testStart('A11Y-FULL-006: Verify color contrast ratios');
    
    const homePage = new HomePage(page);
    await homePage.open();
    
    const result = await AccessibilityHelper.checkColorContrast(page);
    
    // Should have more passing than failing
    expect(result.passed).toBeGreaterThan(result.failed);
    
    Logger.testEnd('A11Y-FULL-006');
  });

  test('A11Y-FULL-007: Keyboard navigation should work', async ({ page }) => {
    Logger.testStart('A11Y-FULL-007: Keyboard navigation should work');
    
    const homePage = new HomePage(page);
    await homePage.open();
    
    // Should be able to tab through at least 5 interactive elements
    await AccessibilityHelper.checkKeyboardNavigation(page, 5);
    
    Logger.testEnd('A11Y-FULL-007');
  });

  test('A11Y-FULL-008: Posts page accessibility check', async ({ page }) => {
    Logger.testStart('A11Y-FULL-008: Posts page accessibility check');
    
    await page.goto('https://blog-person-fe.vercel.app/en/posts');
    
    const report = await AccessibilityHelper.generateA11yReport(page);
    
    // Posts page should also have good accessibility
    expect(report.imageAltText.withAlt).toBeGreaterThan(0);
    
    Logger.testEnd('A11Y-FULL-008');
  });
});
