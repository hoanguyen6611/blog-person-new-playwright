# Test Execution Guide

## Quick Start

### 1. One-time Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# (or run the setup script)
bash setup.sh
```

### 2. Running Tests

```bash
# Run all tests
npm test

# Run smoke tests only (recommended first run)
npm run test:smoke

# Run regression tests
npm run test:regression

# Run in headed mode (see browser)
npm run test:headed

# Run with UI mode (interactive)
npm run test:ui

# Run debug mode (step through)
npm run test:debug
```

## Test Naming Convention

All tests follow this naming convention:

```
[TEST-TYPE-###] Short description of what's being tested @tags
```

Examples:
- `[SMOKE-001] Website should load successfully @smoke`
- `[REG-015] Start Writing button should navigate @regression`
- `[BUG-123] Should keep selected language after opening a chapter @bugfix`

## Smoke Tests Overview

Location: `tests/smoke/smoke.spec.ts`

Smoke tests validate critical functionality that must work:

| ID | Test | Tags |
|----|------|------|
| SMOKE-001 | Website loads successfully | @smoke |
| SMOKE-002 | Page title is correct | @smoke |
| SMOKE-003 | Header and navigation visible | @smoke |
| SMOKE-004 | Footer visible | @smoke |
| SMOKE-005 | Main content visible | @smoke |
| SMOKE-006 | Home navigation works | @smoke |
| SMOKE-007 | All Posts link works | @smoke |
| SMOKE-008 | Language switcher visible | @smoke @language |
| SMOKE-009 | Language switcher works | @smoke @language |
| SMOKE-010 | About page accessible | @smoke @navigation |
| SMOKE-011 | Logo navigates home | @smoke @navigation |
| SMOKE-012 | No console errors | @smoke |
| SMOKE-013 | New Post button visible | @smoke |
| SMOKE-014 | Theme toggle visible | @smoke |
| SMOKE-015 | Trending link works | @smoke @navigation |

**Run smoke tests:**
```bash
npm run test:smoke
```

## Regression Tests Overview

Location: `tests/regression/regression.spec.ts`

Regression tests verify complete functionality and catch feature breakage:

| ID | Test | Tags |
|----|------|------|
| REG-001 | All navigation links accessible | @regression @navigation |
| REG-002 | Language switching preserves route | @regression @language |
| REG-003 | Browser back button works | @regression @navigation |
| REG-004 | Page reload maintains state | @regression |
| REG-005 | Direct URL access works | @regression @navigation |
| REG-006 | Posts search functionality | @regression |
| REG-007 | Posts sorting works | @regression @navigation |
| REG-008 | Footer links accessible | @regression @navigation |
| REG-009 | Mobile responsive (375x667) | @regression @responsive |
| REG-010 | Tablet responsive (768x1024) | @regression @responsive |
| REG-011 | Desktop responsive (1920x1080) | @regression @responsive |
| REG-012 | Featured Posts load | @regression |
| REG-013 | Recent Posts load | @regression |
| REG-014 | Explore Categories visible | @regression |
| REG-015 | Start Writing navigates | @regression |
| REG-016 | Theme toggle works | @regression |

**Run regression tests:**
```bash
npm run test:regression
```

## Running Tests by Tag

### All Smoke Tests
```bash
npx playwright test --grep @smoke
```

### All Navigation Tests
```bash
npx playwright test --grep @navigation
```

### All Language Tests
```bash
npx playwright test --grep @language
```

### All Responsive Tests
```bash
npx playwright test --grep @responsive
```

### All Bug Fix Tests
```bash
npx playwright test --grep @bugfix
```

## Running Tests by Browser

### Chromium Only
```bash
npm test -- --project=chromium
```

### Firefox Only
```bash
npm test -- --project=firefox
```

### Safari Only
```bash
npm test -- --project=webkit
```

### Mobile Chrome
```bash
npm test -- --project="Mobile Chrome"
```

### iPad
```bash
npm test -- --project="iPad Pro"
```

## Running Specific Tests

### Single test file
```bash
npx playwright test tests/smoke/smoke.spec.ts
```

### Single test by name
```bash
npx playwright test -g "should load successfully"
```

### Multiple tags
```bash
npx playwright test --grep "@smoke|@navigation"
```

## Test Reports

### View HTML Report
```bash
npm run report
```

This opens the detailed HTML report showing:
- Test results summary
- Each test with status
- Screenshots on failure
- Videos on failure (if configured)
- Full execution timeline
- Network activity

### Generate Report Manually
```bash
npx playwright show-report
```

## CI/CD Execution

### GitHub Actions

Tests run automatically on:
- Push to `main` or `develop`
- Pull requests to `main` or `develop`  
- Daily schedule at 2:00 AM UTC

Pipeline flow:
1. **Smoke Tests** run first (must pass)
2. **Regression Tests** run if smoke passes
3. **Report merging** combines results
4. **Artifacts** uploaded (reports, screenshots, videos)

View results:
1. Go to **Actions** tab in GitHub
2. Click on the workflow run
3. See test results, logs, and artifacts

## Debugging Failed Tests

### Debug Mode
```bash
npm run test:debug
```

This opens Playwright Inspector allowing:
- Step through code line by line
- Pause on specific lines
- Inspect elements
- View console output
- Access network tab

### Headed Mode
```bash
npm run test:headed
```

Run tests with browser visible to watch execution.

### Trace Files
```bash
npx playwright test --trace on
```

Creates trace files for failed tests that can be played back:
```bash
npx playwright show-trace test-results/trace.zip
```

### Screenshots & Videos
Screenshots and videos are captured on failure in:
- `test-results/screenshots/` - Screenshots
- `test-results/videos/` - Video recordings
- `playwright-report/` - Full HTML report

## Performance Tips

### Run in Parallel
```bash
npm test -- --workers=4
```

### Run Single Worker (for debugging)
```bash
npm test -- --workers=1
```

### Run Without Headed Mode (faster)
```bash
npm test -- --headed=false
```

### Disable Video/Screenshots (faster)
Edit `playwright.config.ts` to set:
```typescript
use: {
  video: 'off',
  screenshot: 'off',
}
```

## Environment Configuration

### Set Base URL
```bash
BASE_URL=https://staging-blog.example.com npm test
```

### Headless Mode
```bash
HEADED=true npm test
```

### Slow Motion
```bash
SLOW_MO=1000 npm test  # 1 second delay between actions
```

## Troubleshooting

### Tests Timeout
- Increase timeout in `playwright.config.ts`
- Use explicit waits instead of fixed waits
- Check network conditions

### Selector Not Found
- Use Codegen: `npm run codegen`
- Inspect element in DevTools
- Check page is fully loaded

### Flaky Tests
- Use `waitForNavigation()`, `waitForLoadState()`
- Don't use fixed `waitForTimeout()`
- Make tests independent
- Check for race conditions

### Permission Denied
```bash
# Clear npm cache
npm cache clean --force

# Reinstall
rm -rf node_modules package-lock.json
npm install
```

## Best Practices

1. **Run smoke tests first** - Quick validation
2. **Then run regression** - Full coverage
3. **Check reports** - Review failures carefully
4. **Debug failures** - Use debug mode to understand issues
5. **Keep tests independent** - Each should work alone
6. **Use meaningful names** - Describe what's tested
7. **Update test data** - Don't hard-code values
8. **Add new tests** - For new features and bugs
9. **Maintain page objects** - Keep them clean and reusable
10. **Document changes** - Update README when modifying framework

## Test Maintenance

### Adding New Smoke Test
```typescript
test('[SMOKE-016] My new feature @smoke', async ({ homePage }) => {
  await homePage.open();
  // Test steps...
  expect(true).toBe(true);
});
```

### Adding New Regression Test
```typescript
test('[REG-017] My detailed test @regression @myfeature', async ({ page, postsPage }) => {
  await postsPage.open();
  // Test steps...
  expect(result).toBe(expected);
});
```

### Adding Bug Fix Test
```typescript
test('[BUG-123] Should keep language after navigation @bugfix', async ({ header, homePage }) => {
  // Reproduce bug condition
  // Verify fix works
});
```

## Continuous Integration

### Local CI Simulation
```bash
# Run as CI would
CI=true npm test
```

### Pre-commit Hook
Add to `.git/hooks/pre-commit`:
```bash
#!/bin/bash
npm run test:smoke
if [ $? -ne 0 ]; then
  echo "Smoke tests failed. Commit blocked."
  exit 1
fi
```

## Performance Monitoring

### Time Test Execution
```bash
time npm run test:smoke
```

### Test Count
```bash
npx playwright test --list
```

### Test Statistics
Results appear in HTML report with:
- Total tests run
- Passed/Failed count
- Execution time per test
- Browser breakdown

---

For more information, see [README.md](README.md)
