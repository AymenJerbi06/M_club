import { defineConfig } from "@playwright/test";

const baseURL = process.env.MCLUB_TEST_URL || "http://localhost:3100";

export default defineConfig({
  testDir: "./tests",
  timeout: 60000,
  workers: 2,
  reporter: "list",
  use: { baseURL, reducedMotion: "reduce", screenshot: "only-on-failure", trace: "retain-on-failure", launchOptions: process.env.MCLUB_CHROME ? { executablePath: process.env.MCLUB_CHROME } : undefined },
  projects: [
    { name: "small-phone", use: { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true } },
    { name: "phone", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    { name: "phone-landscape", use: { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true } },
    { name: "tablet", use: { viewport: { width: 820, height: 1180 }, hasTouch: true } },
    { name: "computer", use: { viewport: { width: 1440, height: 900 } } },
    { name: "iphone", use: { browserName: "webkit", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
  webServer: process.env.MCLUB_TEST_URL ? undefined : { command: "npm run build && npm start -- --port 3100", url: baseURL, reuseExistingServer: true, timeout: 180000 },
});
