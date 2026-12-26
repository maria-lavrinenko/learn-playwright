import { defineConfig, devices } from "@playwright/test";
import fs from "node:fs";

const macChromePath =
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

// Priority: 1. CHROME_PATH env var -> 2. macOS Chrome (only outside CI) -> 3. Playwright's built-in Chromium
const executablePath =
  process.env.CHROME_PATH ||
  (!process.env.CI && fs.existsSync(macChromePath) ? macChromePath : undefined);

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        // Only attach launchOptions.executablePath when we actually have a custom path
        ...(executablePath ? { launchOptions: { executablePath } } : {}),
      },
    },
    {
      name: "Mobile Chrome",
      use: {
        ...devices["iPhone 17 Pro"],
        browserName: "chromium",
        ...(executablePath ? { launchOptions: { executablePath } } : {}),
      },
    },
  ],
});
