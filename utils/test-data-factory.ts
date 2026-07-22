/**
 * Test data factory for generating test data
 */

export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  imageUrl?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'moderator';
}

/**
 * Post Factory
 */
export class PostFactory {
  static createPost(overrides?: Partial<Post>): Post {
    const now = new Date().toISOString();
    
    return {
      id: `post-${Math.random().toString(36).substr(2, 9)}`,
      title: 'Test Post: ' + Math.random().toString(36).substr(2, 9),
      content: 'This is a test post content with some sample text...',
      excerpt: 'Short excerpt of the test post...',
      author: 'Test Author',
      createdAt: now,
      updatedAt: now,
      tags: ['test', 'automation'],
      imageUrl: 'https://via.placeholder.com/300x200',
      ...overrides,
    };
  }

  static createMultiplePosts(count: number, overrides?: Partial<Post>): Post[] {
    return Array.from({ length: count }, (_, i) =>
      this.createPost({
        title: `Post ${i + 1}`,
        ...overrides,
      })
    );
  }

  static createPostWithTags(tags: string[], overrides?: Partial<Post>): Post {
    return this.createPost({
      tags,
      ...overrides,
    });
  }
}

/**
 * User Factory
 */
export class UserFactory {
  static createUser(overrides?: Partial<User>): User {
    return {
      id: `user-${Math.random().toString(36).substr(2, 9)}`,
      name: 'Test User ' + Math.random().toString(36).substr(2, 5),
      email: `test-${Math.random().toString(36).substr(2, 5)}@example.com`,
      role: 'user',
      ...overrides,
    };
  }

  static createAdmin(overrides?: Partial<User>): User {
    return this.createUser({
      role: 'admin',
      ...overrides,
    });
  }

  static createMultipleUsers(count: number, overrides?: Partial<User>): User[] {
    return Array.from({ length: count }, (_, i) =>
      this.createUser({
        name: `User ${i + 1}`,
        ...overrides,
      })
    );
  }
}

/**
 * Test Data Builder for complex scenarios
 */
export class TestDataBuilder {
  private posts: Post[] = [];
  private users: User[] = [];

  addPosts(count: number, overrides?: Partial<Post>): this {
    this.posts.push(...PostFactory.createMultiplePosts(count, overrides));
    return this;
  }

  addUsers(count: number, overrides?: Partial<User>): this {
    this.users.push(...UserFactory.createMultipleUsers(count, overrides));
    return this;
  }

  addAdmins(count: number): this {
    for (let i = 0; i < count; i++) {
      this.users.push(UserFactory.createAdmin());
    }
    return this;
  }

  withPostsHavingTags(tags: string[], count: number): this {
    this.posts.push(
      ...Array.from({ length: count }, () => PostFactory.createPostWithTags(tags))
    );
    return this;
  }

  build(): { posts: Post[]; users: User[] } {
    return {
      posts: this.posts,
      users: this.users,
    };
  }

  reset(): this {
    this.posts = [];
    this.users = [];
    return this;
  }
}

/**
 * Common test data sets
 */
export const PREDEFINED_TEST_DATA = {
  VALID_SEARCH_QUERIES: [
    'typescript',
    'javascript',
    'react',
    'nodejs',
    'testing',
    'playwright',
  ],

  INVALID_SEARCH_QUERIES: [
    'xyz123notfound',
    '!@#$%^&*()',
    'nonexistentpost123456789',
  ],

  POST_TAGS: [
    'typescript',
    'javascript',
    'react',
    'node.js',
    'testing',
    'automation',
    'web-development',
    'backend',
    'frontend',
    'fullstack',
  ],

  SORT_OPTIONS: [
    { value: 'latest', label: 'Latest' },
    { value: 'trending', label: 'Trending' },
    { value: 'popular', label: 'Popular' },
    { value: 'oldest', label: 'Oldest' },
  ],

  FILTER_OPTIONS: [
    { name: 'Technology', value: 'tech' },
    { name: 'Tutorial', value: 'tutorial' },
    { name: 'News', value: 'news' },
    { name: 'Review', value: 'review' },
  ],

  PAGINATION_LIMITS: [5, 10, 20, 50],

  VIEWPORT_SIZES: [
    { name: 'Mobile', width: 375, height: 667 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Laptop', width: 1366, height: 768 },
    { name: 'Desktop', width: 1920, height: 1080 },
    { name: 'Large Desktop', width: 2560, height: 1440 },
  ],

  BROWSERS: ['chromium', 'firefox', 'webkit'],

  API_TIMEOUTS: {
    fast: 1000,
    normal: 3000,
    slow: 5000,
    verySlow: 10000,
  },

  PERFORMANCE_THRESHOLDS: {
    pageLoadTime: 5000,
    firstContentfulPaint: 2000,
    largestContentfulPaint: 4000,
    cumulativeLayoutShift: 0.1,
  },
};

/**
 * Get random item from array
 */
export function getRandomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Get random items from array
 */
export function getRandomItems<T>(array: T[], count: number): T[] {
  const result: T[] = [];
  for (let i = 0; i < count; i++) {
    result.push(getRandomItem(array));
  }
  return result;
}
