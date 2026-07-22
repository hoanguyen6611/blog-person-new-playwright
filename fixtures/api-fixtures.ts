import { test as baseTest } from '@playwright/test';
import { Page } from '@playwright/test';

/**
 * Mock data for API fixtures
 */
export const MOCK_POSTS_DATA = {
  data: [
    {
      id: '1',
      title: 'Getting Started with TypeScript',
      excerpt: 'Learn the basics of TypeScript',
      content: 'TypeScript is a typed superset of JavaScript...',
      createdAt: '2024-01-15',
      updatedAt: '2024-01-15',
      author: 'Test Author',
      tags: ['typescript', 'javascript'],
      imageUrl: 'https://via.placeholder.com/300x200',
    },
    {
      id: '2',
      title: 'Mastering React Hooks',
      excerpt: 'Advanced React Hooks patterns',
      content: 'React Hooks revolutionized functional components...',
      createdAt: '2024-01-14',
      updatedAt: '2024-01-14',
      author: 'Test Author',
      tags: ['react', 'hooks'],
      imageUrl: 'https://via.placeholder.com/300x200',
    },
  ],
  total: 2,
  page: 1,
  limit: 10,
};

export const MOCK_ERROR_RESPONSE = {
  error: 'Internal Server Error',
  message: 'Something went wrong',
  statusCode: 500,
};

export const MOCK_NOT_FOUND = {
  error: 'Not Found',
  message: 'Resource not found',
  statusCode: 404,
};

/**
 * Custom fixture for API mocking
 */
export const testWithMockedAPI = baseTest.extend<{
  apiMocked: boolean;
  interceptApiCall: (
    pattern: string | RegExp,
    responseBody: object | string,
    statusCode?: number
  ) => Promise<void>;
}>({
  apiMocked: false,
  interceptApiCall: async ({ page }, use) => {
    const interceptors = new Map<string, object>();

    const interceptor = async (
      pattern: string | RegExp,
      responseBody: object | string,
      statusCode: number = 200
    ) => {
      const key = pattern instanceof RegExp ? pattern.source : pattern;
      interceptors.set(key, { responseBody, statusCode });

      await page.route(pattern, async (route) => {
        const response = interceptors.get(key);
        if (response) {
          const body = typeof response.responseBody === 'string'
            ? response.responseBody
            : JSON.stringify(response.responseBody);
          
          await route.fulfill({
            status: response.statusCode || 200,
            contentType: 'application/json',
            body,
          });
        } else {
          await route.continue();
        }
      });
    };

    await use(interceptor);
  },
});

/**
 * Custom fixture for API error simulation
 */
export const testWithAPIError = baseTest.extend<{
  simulateApiError: (pattern: string | RegExp, statusCode: number, errorMessage?: string) => Promise<void>;
}>({
  simulateApiError: async ({ page }, use) => {
    const errorSimulator = async (
      pattern: string | RegExp,
      statusCode: number,
      errorMessage: string = 'API Error'
    ) => {
      await page.route(pattern, async (route) => {
        await route.fulfill({
          status: statusCode,
          contentType: 'application/json',
          body: JSON.stringify({
            error: errorMessage,
            statusCode,
          }),
        });
      });
    };

    await use(errorSimulator);
  },
});

/**
 * Combined fixture with both mocking and error simulation
 */
export const testWithAPIMocking = baseTest.extend<{
  mockAPI: (pattern: string | RegExp, response: object | string, statusCode?: number) => Promise<void>;
  mockAPIError: (pattern: string | RegExp, statusCode: number, message?: string) => Promise<void>;
  recordAPI: () => Map<string, { request: object; response: object }>;
}>({
  mockAPI: async ({ page }, use) => {
    const mockApiFunc = async (
      pattern: string | RegExp,
      response: object | string,
      statusCode: number = 200
    ) => {
      await page.route(pattern, async (route) => {
        const body = typeof response === 'string' ? response : JSON.stringify(response);
        await route.fulfill({
          status: statusCode,
          contentType: 'application/json',
          body,
        });
      });
    };
    await use(mockApiFunc);
  },

  mockAPIError: async ({ page }, use) => {
    const mockErrorFunc = async (
      pattern: string | RegExp,
      statusCode: number,
      message: string = 'API Error'
    ) => {
      await page.route(pattern, async (route) => {
        await route.fulfill({
          status: statusCode,
          contentType: 'application/json',
          body: JSON.stringify({ error: message, statusCode }),
        });
      });
    };
    await use(mockErrorFunc);
  },

  recordAPI: async ({ page }, use) => {
    const requests = new Map<string, { request: object; response: object }>();

    page.on('response', async (response) => {
      const request = response.request();
      const url = request.url();
      try {
        const responseBody = await response.json();
        requests.set(url, {
          request: {
            url,
            method: request.method(),
            headers: request.headers(),
          },
          response: responseBody,
        });
      } catch {
        // Response is not JSON
      }
    });

    await use(() => requests);
  },
});
