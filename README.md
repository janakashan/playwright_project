# Playwright Testing Workspace

A complete Playwright testing setup with TypeScript support, Page Object Model pattern, and multiple test examples.

## 📁 Project Structure

```
test_automation/
├── tests/
│   ├── fixtures/           # Reusable test fixtures
│   │   └── pageFixtures.ts
│   ├── pages/              # Page Object Models
│   │   └── homePage.ts
│   ├── example.spec.ts     # Example UI tests
│   └── api.spec.ts         # Example API tests
├── playwright.config.ts    # Playwright configuration
├── package.json            # Project dependencies
├── tsconfig.json          # TypeScript configuration
└── README.md
```

## 🚀 Getting Started

### Installation

Install dependencies:
```bash
npm install
```

### Run Tests

Run all tests:
```bash
npm test
```

Run tests in UI mode:
```bash
npm run test:ui
```

Run tests in headed mode (see browser):
```bash
npm run test:headed
```

Run tests in debug mode:
```bash
npm run test:debug
```

### Run Tests by Browser

Test in specific browsers:
```bash
npm run test:chrome      # Chromium
npm run test:firefox     # Firefox
npm run test:webkit      # WebKit (Safari)
```

### View Test Report

After running tests, view the HTML report:
```bash
npm run report
```

## 📋 Configuration

The `playwright.config.ts` file includes:
- **Multiple Browsers**: Chromium, Firefox, WebKit
- **Mobile Testing**: Pixel 5, iPhone 12
- **Reporting**: HTML reports with screenshots and videos on failure
- **Screenshots & Videos**: Captured on test failure
- **Trace**: Captured on first retry for debugging
- **Retries**: Configured for CI environments
- **Web Server**: Auto-starts dev server (configurable)

## 📝 Example Tests

### Page Object Model Pattern (`tests/pages/homePage.ts`)
Encapsulates page interactions for maintainability and reusability.

### Fixtures (`tests/fixtures/pageFixtures.ts`)
Extends Playwright fixtures with custom page objects.

### UI Tests (`tests/example.spec.ts`)
Demonstrates page interactions and assertions.

### API Tests (`tests/api.spec.ts`)
Shows how to test REST APIs with Playwright.

## 🛠️ Writing New Tests

1. Create a new file in `tests/` folder with `.spec.ts` extension
2. Import test fixtures or Playwright test
3. Use `test.describe()` for grouping tests
4. Write your test cases with `test()` blocks

Example:
```typescript
import { test, expect } from '@playwright/test';

test('my first test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
```

## 📚 Resources

- [Playwright Documentation](https://playwright.dev)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Debugging Guide](https://playwright.dev/docs/debug)

## ⚙️ Configuration Tips

- Update `baseURL` in `playwright.config.ts` for your application
- Modify `webServer` command if using a different dev server
- Adjust `retries` and `workers` based on your CI/CD setup
- Add environment-specific configs as needed
