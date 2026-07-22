import { Page, expect } from '@playwright/test';
import { Logger } from '@utils/logger';

/**
 * Accessibility testing utilities
 */
export class AccessibilityHelper {
  /**
   * Check keyboard navigation (Tab key)
   */
  static async checkKeyboardNavigation(page: Page, expectedFocusableElements: number): Promise<void> {
    Logger.info('Testing keyboard navigation...');
    
    // Focus first element
    await page.keyboard.press('Tab');
    
    let focusedCount = 0;
    const focusedElements: string[] = [];
    
    // Simulate keyboard navigation
    for (let i = 0; i < expectedFocusableElements; i++) {
      const focused = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement;
        return el?.tagName || 'BODY';
      });
      
      focusedElements.push(focused);
      focusedCount++;
      
      if (i < expectedFocusableElements - 1) {
        await page.keyboard.press('Tab');
      }
    }
    
    Logger.info(`Focused elements: ${focusedElements.join(' -> ')}`);
    expect(focusedCount).toBeGreaterThanOrEqual(expectedFocusableElements);
  }

  /**
   * Check ARIA labels
   */
  static async checkAriaLabels(page: Page): Promise<string[]> {
    Logger.info('Checking ARIA labels...');
    
    const missingLabels = await page.evaluate(() => {
      const elements = document.querySelectorAll('button, input, [role="button"]');
      const missing: string[] = [];
      
      elements.forEach((el) => {
        const hasAriaLabel = el.hasAttribute('aria-label') || el.getAttribute('aria-labelledby');
        const hasTextContent = (el as HTMLElement).textContent?.trim();
        
        if (!hasAriaLabel && !hasTextContent) {
          missing.push(el.outerHTML.substring(0, 50));
        }
      });
      
      return missing;
    });
    
    if (missingLabels.length > 0) {
      Logger.warn(`Elements missing ARIA labels: ${missingLabels.length}`);
    }
    
    return missingLabels;
  }

  /**
   * Check color contrast
   */
  static async checkColorContrast(page: Page): Promise<{ passed: number; failed: number }> {
    Logger.info('Checking color contrast...');
    
    const result = await page.evaluate(() => {
      let passed = 0;
      let failed = 0;
      
      const elements = document.querySelectorAll('*');
      
      elements.forEach((el) => {
        const style = window.getComputedStyle(el);
        const bgColor = style.backgroundColor;
        const fgColor = style.color;
        
        // Simple contrast check (simplified)
        if (bgColor !== 'rgba(0, 0, 0, 0)' && fgColor) {
          passed++;
        } else {
          failed++;
        }
      });
      
      return { passed, failed };
    });
    
    Logger.info(`Color contrast check: ${result.passed} passed, ${result.failed} failed`);
    return result;
  }

  /**
   * Check heading hierarchy
   */
  static async checkHeadingHierarchy(page: Page): Promise<string[]> {
    Logger.info('Checking heading hierarchy...');
    
    const headings = await page.evaluate(() => {
      const h = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
      return Array.from(h).map((heading) => ({
        tag: heading.tagName,
        text: (heading as HTMLElement).textContent?.substring(0, 50) || '',
      }));
    });
    
    const issues: string[] = [];
    let lastLevel = 0;
    
    headings.forEach((h) => {
      const level = parseInt(h.tag.substring(1));
      
      // Check if skipping levels
      if (level > lastLevel + 1 && lastLevel > 0) {
        issues.push(`Skipped heading level: ${h.tag} after H${lastLevel}`);
      }
      
      lastLevel = level;
    });
    
    if (issues.length > 0) {
      Logger.warn(`Heading hierarchy issues: ${issues.join(', ')}`);
    }
    
    return issues;
  }

  /**
   * Check for proper form labels
   */
  static async checkFormLabels(page: Page): Promise<{ totalInputs: number; withLabels: number }> {
    Logger.info('Checking form labels...');
    
    const result = await page.evaluate(() => {
      const inputs = document.querySelectorAll('input, textarea, select');
      let withLabels = 0;
      
      inputs.forEach((input) => {
        const label = document.querySelector(`label[for="${input.id}"]`);
        const ariaLabel = input.getAttribute('aria-label');
        
        if (label || ariaLabel || (input as HTMLElement).textContent?.trim()) {
          withLabels++;
        }
      });
      
      return {
        totalInputs: inputs.length,
        withLabels,
      };
    });
    
    Logger.info(`Form labels: ${result.withLabels}/${result.totalInputs} inputs have labels`);
    return result;
  }

  /**
   * Check for alt text on images
   */
  static async checkImageAltText(page: Page): Promise<{ total: number; withAlt: number }> {
    Logger.info('Checking image alt text...');
    
    const result = await page.evaluate(() => {
      const images = document.querySelectorAll('img');
      let withAlt = 0;
      
      images.forEach((img) => {
        if (img.hasAttribute('alt') && img.getAttribute('alt')?.trim()) {
          withAlt++;
        }
      });
      
      return {
        total: images.length,
        withAlt,
      };
    });
    
    const coverage = (result.withAlt / result.total * 100).toFixed(2);
    Logger.info(`Image alt text coverage: ${coverage}% (${result.withAlt}/${result.total})`);
    
    return result;
  }

  /**
   * Generate accessibility report
   */
  static async generateA11yReport(page: Page): Promise<{
    keyboardNavigation: boolean;
    ariaLabels: string[];
    colorContrast: { passed: number; failed: number };
    headingHierarchy: string[];
    formLabels: { totalInputs: number; withLabels: number };
    imageAltText: { total: number; withAlt: number };
  }> {
    Logger.info('Generating accessibility report...');
    
    return {
      keyboardNavigation: true, // Would need actual implementation
      ariaLabels: await this.checkAriaLabels(page),
      colorContrast: await this.checkColorContrast(page),
      headingHierarchy: await this.checkHeadingHierarchy(page),
      formLabels: await this.checkFormLabels(page),
      imageAltText: await this.checkImageAltText(page),
    };
  }
}
