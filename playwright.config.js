const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './tests', timeout: 15000, retries: 0, workers: 2, reporter: [['list']],
  use: { baseURL: 'http://localhost:4747', screenshot: 'only-on-failure', launchOptions: { executablePath: process.env.CHROME_PATH || undefined } },
  webServer: { command: 'node serve.js', url: 'http://localhost:4747/app/', reuseExistingServer: true, timeout: 20000 },
});
