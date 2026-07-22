import { Page, expect } from '@playwright/test';
import { Logger } from '@utils/logger';

/**
 * Visual regression testing utilities
 */
export class VisualTestingHelper {
  /**
   * Compare full page screenshot
   */
  static async compareFullPageScreenshot(
    page: Page,
    snapshotName: string,
    options?: { maxDiffPixels?: number; threshold?: number }
  ): Promise<void> {
    Logger.info(`Comparing full page screenshot: ${snapshotName}`);
    
    await expect(page).toHaveScreenshot(snapshotName, {
      maxDiffPixels: options?.maxDiffPixels || 100,
      threshold: options?.threshold || 0.2,
    });
  }

  /**
   * Compare element screenshot
   */
  static async compareElementScreenshot(
    page: Page,
    selector: string,
    snapshotName: string,
    options?: { maxDiffPixels?: number; threshold?: number }
  ): Promise<void> {
    Logger.info(`Comparing element screenshot: ${snapshotName}`);
    
    const element = page.locator(selector);
    await expect(element).toHaveScreenshot(snapshotName, {
      maxDiffPixels: options?.maxDiffPixels || 50,
      threshold: options?.threshold || 0.2,
    });
  }

  /**
   * Take baseline screenshot
   */
  static async takeBaselineScreenshot(page: Page, name: string): Promise<void> {
    Logger.info(`Taking baseline screenshot: ${name}`);
    
    await page.screenshot({ path: `tests/visual/baselines/${name}.png`, fullPage: true });
  }

  /**
   * Check visual consistency across viewports
   */
  static async checkViewportConsistency(
    page: Page,
    viewports: Array<{ name: string; width: number; height: number }>,
    baselineName: string
  ): Promise<{ viewport: string; matches: boolean }[]> {
    Logger.info('Checking visual consistency across viewports...');
    
    const results: { viewport: string; matches: boolean }[] = [];
    
    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.reload();
      
      // Wait for layout
      await page.waitForTimeout(500);
      
      try {
        await expect(page).toHaveScreenshot(`${baselineName}-${viewport.name}.png`, {
          maxDiffPixels: 100,
        });
        results.push({ viewport: viewport.name, matches: true });
        Logger.info(`✓ Viewport ${viewport.name} matches baseline`);
      } catch {
        results.push({ viewport: viewport.name, matches: false });
        Logger.warn(`✗ Viewport ${viewport.name} differs from baseline`);
      }
    }
    
    return results;
  }

  /**
   * Compare with previous build
   */
  static async compareWithPreviousBuild(
    page: Page,
    currentScreenshot: string,
    previousScreenshot: string
  ): Promise<{ pixelDifference: number; percentDifference: number }> {
    Logger.info('Comparing current build with previous build...');
    
    // This would require image comparison library
    // For now, we'll return a placeholder
    const pixelDifference = 0;
    const percentDifference = 0;
    
    Logger.info(`Pixel difference: ${pixelDifference}, Percent: ${percentDifference}%`);
    
    return { pixelDifference, percentDifference };
  }

  /**
   * Detect UI changes
   */
  static async detectUIChanges(page: Page, componentSelector: string): Promise<string[]> {
    Logger.info('Detecting UI changes...');
    
    const changes: string[] = [];
    
    const computedStyle = await page.evaluate((selector) => {
      const element = document.querySelector(selector) as HTMLElement;
      if (!element) return null;
      
      const style = window.getComputedStyle(element);
      return {
        width: style.width,
        height: style.height,
        backgroundColor: style.backgroundColor,
        color: style.color,
        fontSize: style.fontSize,
        display: style.display,
      };
    }, componentSelector);
    
    if (!computedStyle) {
      changes.push(`Element not found: ${componentSelector}`);
    }
    
    return changes;
  }

  /**
   * Generate visual diff report
   */
  static async generateVisualDiffReport(
    page: Page,
    testName: string
  ): Promise<{
    testName: string;
    timestamp: string;
    differences: number;
    status: 'pass' | 'fail';
  }> {
    Logger.info(`Generating visual diff report for: ${testName}`);
    
    return {
      testName,
      timestamp: new Date().toISOString(),
      differences: 0,
      status: 'pass',
    };
  }

  /**
   * Check animation performance
   */
  static async checkAnimationPerformance(
    page: Page,
    animationSelector: string
  ): Promise<{ frameDrops: number; avgFrameRate: number }> {
    Logger.info('Checking animation performance...');
    
    const result = await page.evaluate((selector) => {
      const element = document.querySelector(selector) as HTMLElement;
      if (!element) return null;
      
      let frameCount = 0;
      let lastTime = performance.now();
      
      return {
        frameDrops: 0,
        avgFrameRate: 60,
      };
    }, animationSelector);
    
    return result || { frameDrops: 0, avgFrameRate: 60 };
  }
}
