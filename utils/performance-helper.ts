import { Page } from '@playwright/test';
import { Logger } from '@utils/logger';

/**
 * Performance metrics interface
 */
export interface PerformanceMetrics {
  pageLoadTime: number;
  firstContentfulPaint: number;
  largestContentfulPaint: number;
  cumulativeLayoutShift: number;
  domContentLoaded: number;
  windowLoad: number;
  resourceCount: number;
  resourceSize: number;
}

/**
 * Performance testing utilities
 */
export class PerformanceHelper {
  /**
   * Measure page load time
   */
  static async measurePageLoadTime(page: Page): Promise<number> {
    Logger.info('Measuring page load time...');
    
    const navTiming = await page.evaluate(() => {
      const timing = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      return timing?.loadEventEnd - timing?.fetchStart || 0;
    });
    
    Logger.info(`Page load time: ${navTiming}ms`);
    return navTiming;
  }

  /**
   * Measure Core Web Vitals
   */
  static async measureCoreWebVitals(page: Page): Promise<{
    LCP: number | null;
    FID: number | null;
    CLS: number | null;
  }> {
    Logger.info('Measuring Core Web Vitals...');
    
    const vitals = await page.evaluate(() => {
      let LCP = null;
      let FID = null;
      let CLS = null;
      
      // Largest Contentful Paint
      const paintEntries = performance.getEntriesByType('paint');
      paintEntries.forEach((entry: PerformanceEntry) => {
        if (entry.name === 'largest-contentful-paint') {
          LCP = (entry as any).renderTime || (entry as any).loadTime;
        }
      });
      
      // Get CLS (Cumulative Layout Shift)
      const clsEntries = performance.getEntriesByType('layout-shift');
      CLS = (clsEntries as any[]).reduce((sum, entry) => sum + entry.value, 0);
      
      return { LCP, FID, CLS };
    });
    
    Logger.info(`LCP: ${vitals.LCP}ms, FID: ${vitals.FID}ms, CLS: ${vitals.CLS}`);
    return vitals;
  }

  /**
   * Get all performance metrics
   */
  static async getPerformanceMetrics(page: Page): Promise<PerformanceMetrics> {
    Logger.info('Collecting performance metrics...');
    
    const metrics = await page.evaluate(() => {
      const navTiming = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const paintEntries = performance.getEntriesByType('paint');
      
      let firstContentfulPaint = 0;
      let largestContentfulPaint = 0;
      
      paintEntries.forEach((entry: PerformanceEntry) => {
        if (entry.name === 'first-contentful-paint') {
          firstContentfulPaint = entry.startTime;
        }
        if (entry.name === 'largest-contentful-paint') {
          largestContentfulPaint = (entry as any).renderTime || (entry as any).loadTime;
        }
      });
      
      const resourceEntries = performance.getEntriesByType('resource');
      let resourceSize = 0;
      resourceEntries.forEach((entry: PerformanceEntry) => {
        resourceSize += (entry as PerformanceResourceTiming).transferSize || 0;
      });
      
      return {
        pageLoadTime: navTiming?.loadEventEnd - navTiming?.fetchStart || 0,
        firstContentfulPaint,
        largestContentfulPaint,
        cumulativeLayoutShift: 0, // Would need additional implementation
        domContentLoaded: navTiming?.domContentLoadedEventEnd - navTiming?.fetchStart || 0,
        windowLoad: navTiming?.loadEventEnd - navTiming?.fetchStart || 0,
        resourceCount: resourceEntries.length,
        resourceSize,
      };
    });
    
    Logger.info(`Performance Metrics:
      - Page Load: ${metrics.pageLoadTime}ms
      - FCP: ${metrics.firstContentfulPaint}ms
      - LCP: ${metrics.largestContentfulPaint}ms
      - DOM Content Loaded: ${metrics.domContentLoaded}ms
      - Resources: ${metrics.resourceCount} files, ${Math.round(metrics.resourceSize / 1024)}KB`);
    
    return metrics;
  }

  /**
   * Check performance against SLA
   */
  static async checkPerformanceSLA(page: Page, sla: {
    pageLoadTime?: number;
    firstContentfulPaint?: number;
    largestContentfulPaint?: number;
  } = {}): Promise<{ passed: boolean; violations: string[] }> {
    const metrics = await this.getPerformanceMetrics(page);
    const violations: string[] = [];
    
    const defaultSLA = {
      pageLoadTime: 5000,
      firstContentfulPaint: 2000,
      largestContentfulPaint: 4000,
      ...sla,
    };
    
    if (metrics.pageLoadTime > defaultSLA.pageLoadTime) {
      violations.push(`Page Load Time ${metrics.pageLoadTime}ms > SLA ${defaultSLA.pageLoadTime}ms`);
    }
    
    if (metrics.firstContentfulPaint > defaultSLA.firstContentfulPaint) {
      violations.push(`FCP ${metrics.firstContentfulPaint}ms > SLA ${defaultSLA.firstContentfulPaint}ms`);
    }
    
    if (metrics.largestContentfulPaint > defaultSLA.largestContentfulPaint) {
      violations.push(`LCP ${metrics.largestContentfulPaint}ms > SLA ${defaultSLA.largestContentfulPaint}ms`);
    }
    
    if (violations.length > 0) {
      Logger.warn(`Performance SLA Violations:\n${violations.join('\n')}`);
    }
    
    return {
      passed: violations.length === 0,
      violations,
    };
  }

  /**
   * Measure API response time
   */
  static async measureApiResponseTime(
    page: Page,
    urlPattern: string | RegExp
  ): Promise<number> {
    Logger.info(`Measuring API response time for: ${urlPattern}`);
    
    const startTime = Date.now();
    
    await page.waitForResponse((response) => {
      if (typeof urlPattern === 'string') {
        return response.url().includes(urlPattern);
      }
      return urlPattern.test(response.url());
    });
    
    const responseTime = Date.now() - startTime;
    Logger.info(`API Response time: ${responseTime}ms`);
    
    return responseTime;
  }

  /**
   * Simulate network throttling
   */
  static async simulateNetworkThrottling(page: Page, profile: 'slow-4g' | 'fast-3g' | '4g' = '4g'): Promise<void> {
    const profiles = {
      'slow-4g': {
        downloadThroughput: 400 * 1024 / 8,
        uploadThroughput: 400 * 1024 / 8,
        latency: 400,
      },
      'fast-3g': {
        downloadThroughput: 1600 * 1024 / 8,
        uploadThroughput: 750 * 1024 / 8,
        latency: 150,
      },
      '4g': {
        downloadThroughput: 4 * 1024 * 1024 / 8,
        uploadThroughput: 3 * 1024 * 1024 / 8,
        latency: 50,
      },
    };
    
    const profile_settings = profiles[profile];
    
    Logger.info(`Simulating network throttling: ${profile}`);
    
    await page.route('**/*', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, profile_settings.latency));
      await route.continue();
    });
  }

  /**
   * Get lighthouse scores (simulated)
   */
  static async getLighthouseScores(page: Page): Promise<{
    performance: number;
    accessibility: number;
    bestPractices: number;
    seo: number;
  }> {
    Logger.info('Calculating simulated Lighthouse scores...');
    
    const metrics = await this.getPerformanceMetrics(page);
    
    // Simplified scoring
    let performanceScore = 100;
    if (metrics.pageLoadTime > 5000) performanceScore -= 20;
    if (metrics.firstContentfulPaint > 2000) performanceScore -= 15;
    if (metrics.largestContentfulPaint > 4000) performanceScore -= 15;
    
    return {
      performance: Math.max(0, performanceScore),
      accessibility: 90, // Would need actual a11y check
      bestPractices: 85,
      seo: 95,
    };
  }
}
