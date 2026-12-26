# Playwright QA Learning & Automation

End-to-end test automation practice built with **Playwright** and **TypeScript**, following the [Microsoft Learn: Build with Playwright](https://learn.microsoft.com/en-us/training/modules/build-with-playwright) training module.

### Development Environment

I am developing this project on my personal laptop running macOS Monterey 12.7.6, which is currently my only available development environment.

While following the Microsoft Learn Playwright course, I encountered browser compatibility limitations. Rather than abandoning the exercises, I adapted the configuration to use my locally installed Google Chrome for desktop and mobile emulation.

The setup uses locally installed Google Chrome for both desktop testing and mobile device emulation, since Playwright 1.66.0 does not support WebKit on macOS 12.

## Tech Stack

- [Playwright](https://playwright.dev/) (`@playwright/test`)
- TypeScript
- Node.js

## What's Covered

- **Playwright Configuration:** Test execution settings, parallelism, retries, workers, HTML reports, and trace debugging.
- **TypeScript Configuration:** TypeScript setup with Node.js type definitions.
- **Cross-Device Testing:** Running the same tests in Desktop Chrome and Mobile Chrome using Playwright device emulation.
- **Portable Browser Configuration:** Using locally installed Google Chrome on macOS, with a fallback to Playwright Chromium.
- **Smoke Testing:** Basic navigation, page title verification, and link interaction.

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

npx playwright test

# Run all tests (uses local Chrome on macOS if available, or Playwright Chromium elsewhere)
```

2.1 Run Desktop Chrome tests

```bash

npx playwright test --project=chromium
```

2.2 Run Mobile Chrome tests

```bash

npx playwright test --project="Mobile Chrome"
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

### Mobile Browser Testing

The project includes a Mobile Chrome configuration using Playwright's
iPhone 17 Pro device descriptor.

Because macOS Monterey 12.7.6 does not support WebKit with
Playwright 1.66.0, the mobile project uses Chromium instead.

The configuration emulates mobile viewport dimensions, touch
capabilities, and other device characteristics.

Note: Mobile Chrome emulation does not represent real Safari testing
on a physical iPhone.

## Learning Progress

- [x] Playwright project setup
- [x] TypeScript configuration
- [x] Node.js type definitions
- [x] Playwright test configuration
- [x] Device descriptors
- [x] Desktop Chrome testing
- [x] Mobile Chrome emulation
- [x] Cross-device test execution
- [ ] Writing custom tests and locators
- [ ] GitHub Actions CI workflow
