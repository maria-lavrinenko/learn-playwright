# Playwright QA Learning & Automation

End-to-end test automation practice built with **Playwright** and **TypeScript**, following the [Microsoft Learn: Build with Playwright](https://learn.microsoft.com/en-us/training/modules/build-with-playwright) training module.

## Tech Stack

- [Playwright](https://playwright.dev/) (`@playwright/test`)
- TypeScript
- Node.js

## What's Covered

- **Test Configuration (`playwright.config.ts`)**: Configuring `testDir`, parallelism, retries, workers, HTML reporting, and trace-on-first-retry debugging.
- **Portable Browser Resolution**: Uses a custom fallback strategy so the suite runs on an older macOS machine (using local Google Chrome) as well as standard CI/Linux/Windows environments (using Playwright's bundled Chromium).
- **Smoke Tests (`tests/example.spec.ts`)**: Basic navigation, page title, and link interaction assertions.

## Project Structure

```text
├── tests/
│   └── example.spec.ts       # Playwright smoke tests
├── playwright.config.ts      # Browser and test configuration
├── tsconfig.json             # TypeScript configuration
├── package.json              # Project dependencies
├── package-lock.json         # Locked dependency versions
└── README.md
```

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Run the tests

```bash

# Run all tests (uses local Chrome on macOS if available, or Playwright Chromium elsewhere)

npx playwright test --project=chromium

# Run in headed mode (watch the browser)

npx playwright test --project=chromium --headed
```

3. View the test report

```bash
npx playwright show-report
```

## Environment Notes

This project uses a portable executablePath check in playwright.config.ts:

If the CHROME_PATH environment variable is set, Playwright uses that browser binary.

Outside of CI (!process.env.CI), if /Applications/Google Chrome.app/Contents/MacOS/Google Chrome exists, it uses local Google Chrome (useful on older macOS versions where Playwright's latest bundled binaries aren't supported).

In CI or on other operating systems, it falls back cleanly to Playwright's bundled Chromium.

```bash

# Example: override browser path manually

CHROME_PATH=/path/to/chrome npx playwright test --project=chromium
```

## Learning Progress

[x] Project setup and Playwright configuration

[x] Device descriptor inspection (devices registry)

[x] Portable local vs. CI browser configuration

[x] TypeScript configuration and Node.js type definitions

[ ] Writing custom tests and locators

[ ] GitHub Actions CI workflow
