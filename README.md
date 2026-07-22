# Blog Person - Automation Test Framework

Comprehensive automated testing framework for the Blog Person website using **Playwright** and **TypeScript** with Page Object Model pattern.

## 📋 Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Test Categories](#test-categories)
- [Page Object Model](#page-object-model)
- [Adding New Tests](#adding-new-tests)
- [Test Data Management](#test-data-management)
- [CI/CD Pipeline](#cicd-pipeline)
- [Debugging](#debugging)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

This framework provides:

- **Smoke Tests**: Quick validation that critical features work
- **Regression Tests**: Comprehensive testing of all features to catch regressions
- **Page Object Model**: Maintainable, reusable test code
- **Test Data Separation**: Test data isolated from test logic
- **Multi-browser Support**: Chrome, Firefox, Safari
- **Responsive Testing**: Desktop, tablet, mobile viewports
- **CI/CD Integration**: GitHub Actions workflow
- **Detailed Reporting**: HTML reports with screenshots and videos

## 📁 Project Structure

```
blog-person-automation-tests/
├── pages/                          # Page Objects
│   ├── base-page.ts               # Base class with common functionality
│   ├── home-page.ts               # Home page object
│   ├── posts-page.ts              # Posts listing page
│   ├── generic-page.ts            # Generic page for standard pages
│   └── components/
│       ├── header-component.ts    # Shared header component
│       └── footer-component.ts    # Shared footer component
│
├── fixtures/                       # Custom Playwright fixtures
│   └── test-fixtures.ts           # Test fixtures with page objects
│
├── tests/
│   ├── smoke/                     # Smoke tests
│   │   └── smoke.spec.ts
│   └── regression/                # Regression tests
│       └── regression.spec.ts
│
├── data/                          # Test data
│   ├── environments.ts            # Environment configurations
│   └── test-data.ts               # Test data and expected values
│
├── utils/                         # Utilities
│   ├── logger.ts                  # Logging utility
│   └── screenshot-helper.ts       # Screenshot utilities
│
├── .github/
│   └── workflows/
│       └── tests.yml              # GitHub Actions workflow
│
├── playwright.config.ts           # Playwright configuration
├── tsconfig.json                  # TypeScript configuration
├── package.json                   # Project dependencies
└── README.md                      # This file
```

## ✅ Prerequisites

- **Node.js**: v18 or higher
- **npm** or **yarn**: Latest version
- **Git**: For version control

## 🚀 Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd blog-person-automation-tests
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

### 4. Verify installation

```bash
npx playwright --version
```

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the project root (optional):

```env
# Base URL for tests
BASE_URL=https://blog-person-fe.vercel.app/en

# Browser configuration
HEADED=false
SLOW_MO=0

# Timeout settings
TIMEOUT=30000
NAVIGATION_TIMEOUT=30000
```

### Playwright Configuration

Edit `playwright.config.ts` to customize:

- **Base URL**: Default URL for all tests
- **Timeouts**: Global and action timeouts
- **Retries**: Number of retries on CI
- **Projects**: Browsers and devices to test against
- **Reporters**: Report formats (HTML, JSON, etc.)

## 🧪 Running Tests

### Run all tests

```bash
npm test
```

### Run smoke tests only

```bash
npm run test:smoke
```

### Run regression tests only

```bash
npm run test:regression
```

### Run tests in headed mode (see browser)

```bash
npm run test:headed
```

### Run tests with UI mode

```bash
npm run test:ui
```

### Run specific test file

```bash
npx playwright test tests/smoke/smoke.spec.ts
```

### Run tests matching a pattern

```bash
# Run all smoke tests
npx playwright test --grep @smoke

# Run all language tests
npx playwright test --grep @language

# Run all navigation tests
npx playwright test --grep @navigation

# Run all responsive tests
npx playwright test --grep @responsive
```

### Run tests on specific browser

```bash
# Chrome only
npx playwright test --project=chromium

# Firefox only
npx playwright test --project=firefox

# Safari only
npx playwright test --project=webkit

# Mobile Chrome
npx playwright test --project="Mobile Chrome"

# iPad
npx playwright test --project="iPad Pro"
```

### Run tests in debug mode

```bash
npm run test:debug
```

### Generate test code (Codegen)

```bash
npm run codegen
```

## 📊 Test Categories

### Smoke Tests (`@smoke`)

Quick validation of critical functionality:

- Website loads successfully
- Page title is correct
- Header and navigation visible
- Footer visible
- Main content displayed
- Navigation links work
- Language switcher works
- No critical console errors
- Trending link works

**Run smoke tests:**
```bash
npm run test:smoke
```

### Regression Tests (`@regression`)

Comprehensive testing:

- **Navigation**: All links accessible, browser back/forward works
- **Language**: Language switching preserves routes
- **Responsive**: Desktop, tablet, mobile layouts
- **Features**: Posts sorting, Featured Posts, Recent Posts
- **Direct Access**: URLs accessible directly
- **Theme**: Theme toggle works
- **Footer**: All footer links accessible

**Run regression tests:**
```bash
npm run test:regression
```

### Test Tags

Use tags to run specific test categories:

```bash
# Navigation tests
npx playwright test --grep @navigation

# Language tests  
npx playwright test --grep @language

# Responsive tests
npx playwright test --grep @responsive

# Bug fix regression tests
npx playwright test --grep @bugfix
```

## 📄 Page Object Model

### BasePage

Base class with common functionality:

```typescript
// All page objects extend BasePage
class MyPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }
}

// Available methods:
await myPage.goto(url)                    // Navigate to URL
await myPage.verifyUrlContains(text)      // Assert URL
await myPage.verifyPageTitle(title)       // Assert title
await myPage.waitForPageReady()           // Wait for page to load
await myPage.waitForElementVisible(sel)   // Wait for element
await myPage.takeScreenshot(name)         // Take screenshot
await myPage.goBack()                     // Browser back
await myPage.openInNewTab(selector)       // Open link in new tab
```

### Creating Page Objects

1. Create new file in `pages/` directory
2. Extend `BasePage`
3. Define locators using getByRole, getByLabel, etc.
4. Create action methods
5. Create assertion methods
6. Avoid hard-coded selectors and data

**Example:**

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './base-page';

export class MyPage extends BasePage {
  readonly heading: Locator;
  readonly button: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 1 });
    this.button = page.getByRole('button', { name: /Click me/i });
  }

  async clickButton(): Promise<void> {
    await this.button.click();
  }

  async verifyHeadingVisible(): Promise<void> {
    await this.heading.waitFor({ state: 'visible' });
  }
}
```

### Using Fixtures in Tests

Page objects are automatically available through fixtures:

```typescript
import { test } from '@fixtures/test-fixtures';

test('example', async ({ homePage, header, footer }) => {
  // Fixtures automatically inject page objects
  await homePage.open();
  await header.clickAbout();
  await footer.verifyFooterVisible();
});
```

## ➕ Adding New Tests

### 1. Create test file

```bash
# For smoke tests
tests/smoke/my-feature.spec.ts

# For regression tests
tests/regression/my-feature.spec.ts
```

### 2. Write test

```typescript
import { test, expect } from '@fixtures/test-fixtures';
import { Logger } from '@utils/logger';

test.describe('My Feature Tests', () => {
  test('[SMOKE-XXX] should do something @smoke', async ({ homePage }) => {
    Logger.testStart('[SMOKE-XXX] should do something');
    
    // Steps
    await homePage.open();
    await homePage.verifyPageLoaded();
    
    // Assertions
    expect(true).toBe(true);
    
    Logger.testEnd('[SMOKE-XXX] should do something');
  });
});
```

### 3. Best practices

- **Use descriptive test names**: `[TAG-XXX] should describe exact behavior`
- **Use page objects**: Don't use selectors directly in tests
- **Separate test data**: Use data files, not hard-coded values
- **Use logging**: Add Logger calls for visibility
- **Make tests independent**: Each test should work alone
- **Use meaningful assertions**: Check actual expected behavior
- **Tag appropriately**: Use `@smoke`, `@regression`, `@navigation`, etc.

## 📊 Test Data Management

### Test Data Files

Test data is stored in `data/`:

- `environments.ts`: Environment URLs and configurations
- `test-data.ts`: Expected values, search queries, test scenarios

### Using Test Data

```typescript
import { EXPECTED_DATA, SEARCH_TEST_DATA } from '@data/test-data';

test('example', async ({ postsPage }) => {
  // Use test data
  const page = EXPECTED_DATA.PAGES.HOME.EN;
  const searches = SEARCH_TEST_DATA.VALID_SEARCHES;
  
  await postsPage.searchPosts(searches[0]);
});
```

### Adding New Test Data

1. Add data to `data/test-data.ts`
2. Use in tests by importing
3. Don't hard-code values in test files

**Example:**

```typescript
// In data/test-data.ts
export const MY_TEST_DATA = {
  USERS: {
    VALID: { email: 'test@example.com', password: 'password' },
    INVALID: { email: 'wrong@example.com', password: 'wrong' },
  },
};

// In test file
import { MY_TEST_DATA } from '@data/test-data';

test('login', async ({ page }) => {
  await page.fill('#email', MY_TEST_DATA.USERS.VALID.email);
});
```

## 🔄 CI/CD Pipeline

### GitHub Actions

Tests run automatically on:

- **Push** to `main` or `develop` branches
- **Pull requests** to `main` or `develop` branches
- **Schedule**: Daily at 2:00 AM UTC

### Pipeline Steps

1. **Smoke Tests**: Quick validation (must pass)
2. **Regression Tests**: Full suite (if smoke passes)
3. **Report Merge**: Combine results
4. **Artifacts**: Store reports, screenshots, videos

### Viewing Results

1. Go to **Actions** tab in GitHub
2. Click on the test run
3. Check test results and logs
4. Download artifacts (reports, screenshots)

## 🐛 Debugging

### Debug Mode

```bash
npm run test:debug
```

This opens Playwright Inspector with:
- Line-by-line execution
- Element inspection
- Console access
- Network monitoring

### Headed Mode

```bash
npm run test:headed
```

Run tests with browser visible to watch execution.

### Generate Code

```bash
npm run codegen
```

Codegen records your browser interactions and generates code.

### View Reports

```bash
npm run report
```

Opens HTML report in browser with:
- Test results summary
- Test execution timeline
- Screenshots and videos
- Full logs

### Common Issues

**Tests timing out:**
- Increase timeout in `playwright.config.ts`
- Wait for specific conditions instead of fixed waits
- Check network requests in browser

**Flaky tests:**
- Use explicit waits (waitForSelector, waitForURL)
- Avoid `waitForTimeout()`
- Make tests independent
- Check for race conditions

**Screenshots not appearing:**
- Verify test failures capture screenshots
- Check `test-results/screenshots/` directory
- Screenshots only taken on failure by default

## ✨ Best Practices

### Test Design

1. **Make tests independent**: No dependencies between tests
2. **Use meaningful names**: Describe what's being tested
3. **One assertion per test**: Or group related assertions
4. **Setup/Teardown**: Use before/after hooks if needed
5. **No UI navigation in setup**: Use APIs when possible

### Locator Selection

Priority order (most to least preferred):

1. **getByTestId()**: Explicit test attributes
2. **getByRole()**: Semantic HTML roles
3. **getByLabel()**: Form labels
4. **getByPlaceholder()**: Input placeholders
5. **getByText()**: Text content
6. **CSS selectors**: Last resort

**Avoid:**

- XPath (brittle)
- Class-based selectors (change frequently)
- nth-child() (depends on DOM structure)
- Attribute selectors on dynamic attributes

### Test Data

1. **Separate from logic**: Use data files
2. **Environment-specific**: Different URLs for staging/prod
3. **Use constants**: Don't repeat values
4. **Document expected values**: Add comments
5. **Keep data minimal**: Only what's needed

### Stability

1. **Wait for state**: Use `waitForSelector()`, `waitForNavigation()`
2. **No hard waits**: Avoid `page.waitForTimeout()`
3. **Check elements**: Verify visibility before interaction
4. **Handle dynamic content**: Wait for data to load
5. **Test isolation**: Each test should be independent

## ❓ Troubleshooting

### Installation Issues

**Problem**: `npm install` fails
**Solution**: 
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Browser Installation Issues

**Problem**: Playwright browsers not installed
**Solution**:
```bash
npx playwright install
npx playwright install-deps  # For Linux
```

### Test Failures

**Problem**: Tests fail intermittently (flaky)
**Solution**:
- Use explicit waits instead of timeouts
- Increase timeout values
- Check for race conditions
- Run test multiple times to confirm
- Use debug mode to inspect behavior

**Problem**: Selectors not found
**Solution**:
- Use Codegen to find correct selectors
- Check element in browser DevTools
- Verify page is loaded before interaction
- Check for dynamic class names

### Performance Issues

**Problem**: Tests running slowly
**Solution**:
- Run tests in parallel (default)
- Reduce number of projects in config
- Use headless mode (faster)
- Optimize waits and timeouts
- Consider running only affected tests

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

## 📝 Notes

### Proposed data-testid Additions

To improve test stability, consider adding these attributes to the source code:

```html
<!-- Header -->
<header data-testid="main-header">
<nav data-testid="main-navigation">
<button data-testid="mobile-menu-btn">☰</button>

<!-- Navigation Links -->
<a data-testid="nav-home">Home</a>
<a data-testid="nav-trending">Trending</a>
<a data-testid="nav-popular">Most Popular</a>
<a data-testid="nav-about">About</a>

<!-- Hero Section -->
<section data-testid="hero-section">
<h1 data-testid="hero-heading">Transform ideas into impact.</h1>
<button data-testid="start-writing-btn">Start Writing</button>

<!-- Posts -->
<div data-testid="featured-posts">
<article data-testid="post-card-{id}">

<!-- Footer -->
<footer data-testid="main-footer">
<a data-testid="footer-about">About</a>
<a data-testid="footer-contact">Contact</a>
```

## 🤝 Contributing

When adding new tests or page objects:

1. Follow existing patterns
2. Use consistent naming
3. Add documentation
4. Keep tests independent
5. Run tests before committing
6. Update this README if needed

## 📄 License

MIT License - See LICENSE file for details

---

**Last Updated**: 2026-07-22
**Framework Version**: 1.0.0
**Playwright Version**: 1.45.0+
