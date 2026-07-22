import { test as baseTest, Page } from '@playwright/test';
import { HomePage } from '@pages/home-page';
import { PostsPage } from '@pages/posts-page';
import { GenericPage } from '@pages/generic-page';
import { HeaderComponent } from '@pages/components/header-component';
import { FooterComponent } from '@pages/components/footer-component';

/**
 * Custom fixtures that provide initialized Page Objects
 */
type Fixtures = {
  homePage: HomePage;
  postsPage: PostsPage;
  genericPage: GenericPage;
  aboutPage: GenericPage;
  contactPage: GenericPage;
  privacyPage: GenericPage;
  infoPage: GenericPage;
  header: HeaderComponent;
  footer: FooterComponent;
};

export const test = baseTest.extend<Fixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  postsPage: async ({ page }, use) => {
    const postsPage = new PostsPage(page);
    await use(postsPage);
  },

  genericPage: async ({ page }, use) => {
    const genericPage = new GenericPage(page);
    await use(genericPage);
  },

  aboutPage: async ({ page }, use) => {
    const aboutPage = new GenericPage(page);
    await use(aboutPage);
  },

  contactPage: async ({ page }, use) => {
    const contactPage = new GenericPage(page);
    await use(contactPage);
  },

  privacyPage: async ({ page }, use) => {
    const privacyPage = new GenericPage(page);
    await use(privacyPage);
  },

  infoPage: async ({ page }, use) => {
    const infoPage = new GenericPage(page);
    await use(infoPage);
  },

  header: async ({ page }, use) => {
    const header = new HeaderComponent(page);
    await use(header);
  },

  footer: async ({ page }, use) => {
    const footer = new FooterComponent(page);
    await use(footer);
  },
});

export { expect } from '@playwright/test';
