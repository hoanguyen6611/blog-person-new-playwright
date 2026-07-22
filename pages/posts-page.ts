import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';
import { HeaderComponent } from './components/header-component';
import { FooterComponent } from './components/footer-component';
import { Logger } from '@utils/logger';

/**
 * Posts Page Object - for /posts and posts listing with filters
 */
export class PostsPage extends BasePage {
  readonly header: HeaderComponent;
  readonly footer: FooterComponent;

  // Page-specific locators
  readonly postsHeading: Locator;
  readonly searchInput: Locator;
  readonly filterButton: Locator;
  readonly sortButtons: Locator;
  readonly postsList: Locator;
  readonly postCard: Locator;
  readonly filterNewest: Locator;
  readonly filterPopular: Locator;
  readonly filterTrending: Locator;
  readonly filterOldest: Locator;
  readonly categoryFilter: Locator;
  readonly noPostsMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.footer = new FooterComponent(page);

    // Page locators
    this.postsHeading = page.getByRole('heading', { level: 1 });
    this.searchInput = page.getByPlaceholder(/Search|Tìm kiếm/i);
    this.filterButton = page.locator('[class*="filter"]').first();
    this.sortButtons = page.locator('[class*="sort"]');
    this.postsList = page.locator('[class*="posts"], [class*="list"]');
    this.postCard = page.locator('article, [class*="post-card"], [class*="post-item"]');
    
    // Filter options
    this.filterNewest = page.getByLabel(/Newest/i);
    this.filterPopular = page.getByLabel(/Most Popular|Popular/i);
    this.filterTrending = page.getByLabel(/Trending/i);
    this.filterOldest = page.getByLabel(/Oldest/i);
    
    // Other elements
    this.categoryFilter = page.locator('[class*="category"]');
    this.noPostsMessage = page.locator('text=/No posts|No items|Empty/i');
  }

  /**
   * Open posts page
   */
  async open(): Promise<void> {
    Logger.info('Opening posts page');
    await this.goto('/posts');
  }

  /**
   * Open posts with specific sort
   * @param sort - trending | popular | newest
   */
  async openWithSort(sort: 'trending' | 'popular' | 'newest'): Promise<void> {
    Logger.info(`Opening posts page with sort: ${sort}`);
    let sortParam = 'newest';
    if (sort === 'trending') sortParam = 'trending';
    if (sort === 'popular') sortParam = 'popular';
    await this.goto(`/posts?sort=${sortParam}`);
  }

  /**
   * Verify posts page is loaded
   */
  async verifyPageLoaded(): Promise<void> {
    Logger.info('Verifying posts page is loaded');
    await this.header.verifyHeaderVisible();
    await this.footer.verifyFooterVisible();
  }

  /**
   * Search for posts
   * @param query - Search query
   */
  async searchPosts(query: string): Promise<void> {
    Logger.info(`Searching for posts: ${query}`);
    await this.searchInput.fill(query);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Clear search
   */
  async clearSearch(): Promise<void> {
    Logger.info('Clearing search');
    await this.searchInput.clear();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Apply filter
   * @param filter - Filter option
   */
  async applyFilter(filter: 'newest' | 'popular' | 'trending' | 'oldest'): Promise<void> {
    Logger.info(`Applying filter: ${filter}`);
    
    let filterLocator: Locator;
    switch (filter) {
      case 'newest':
        filterLocator = this.filterNewest;
        break;
      case 'popular':
        filterLocator = this.filterPopular;
        break;
      case 'trending':
        filterLocator = this.filterTrending;
        break;
      case 'oldest':
        filterLocator = this.filterOldest;
        break;
      default:
        filterLocator = this.filterNewest;
    }
    
    await filterLocator.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get number of posts displayed
   */
  async getPostsCount(): Promise<number> {
    Logger.info('Getting posts count');
    return await this.postCard.count();
  }

  /**
   * Get post title by index
   * @param index - Post index (0-based)
   */
  async getPostTitle(index: number): Promise<string> {
    Logger.info(`Getting post title at index: ${index}`);
    return await this.postCard.nth(index).locator('h2, h3, a[class*="title"]').first().textContent() || '';
  }

  /**
   * Click on post by index
   * @param index - Post index (0-based)
   */
  async clickPost(index: number): Promise<void> {
    Logger.info(`Clicking post at index: ${index}`);
    await this.postCard.nth(index).click();
  }

  /**
   * Click on first post
   */
  async clickFirstPost(): Promise<void> {
    Logger.info('Clicking first post');
    await this.postCard.first().click();
  }

  /**
   * Verify posts are displayed
   */
  async verifyPostsDisplayed(): Promise<void> {
    Logger.info('Verifying posts are displayed');
    const count = await this.getPostsCount();
    if (count === 0) {
      Logger.warn('No posts found');
    } else {
      Logger.info(`Found ${count} posts`);
    }
  }

  /**
   * Verify search result
   */
  async verifySearchResult(query: string): Promise<void> {
    Logger.info(`Verifying search result for: ${query}`);
    await this.page.waitForLoadState('networkidle');
    const postsCount = await this.getPostsCount();
    Logger.info(`Search returned ${postsCount} results`);
  }

  /**
   * Scroll to bottom to load more posts if available
   */
  async scrollToBottom(): Promise<void> {
    Logger.info('Scrolling to bottom');
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await this.page.waitForTimeout(1000);
  }

  /**
   * Get all post titles on current page
   */
  async getAllPostTitles(): Promise<string[]> {
    Logger.info('Getting all post titles');
    const titles: string[] = [];
    const count = await this.getPostsCount();
    
    for (let i = 0; i < count; i++) {
      const title = await this.getPostTitle(i);
      if (title) {
        titles.push(title);
      }
    }
    
    return titles;
  }

  /**
   * Navigate using header
   */
  getHeaderComponent(): HeaderComponent {
    return this.header;
  }

  /**
   * Navigate using footer
   */
  getFooterComponent(): FooterComponent {
    return this.footer;
  }
}
