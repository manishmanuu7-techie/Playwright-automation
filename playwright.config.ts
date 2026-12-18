
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// 1. Select environment
const environment = (process.env.ENV || 'QA').toLowerCase();

// 2. Load environment file
const envFilePath = path.resolve(
  process.cwd(),
  'config',
  'env',
  `.env.${environment}`
);

const envResult = dotenv.config({
  path: envFilePath,
  override: false
});

// 3. Validate environment file
if (envResult.error) {
  throw new Error(
    `Unable to load environment file: ${envFilePath}. ${envResult.error.message}`
  );
}

// 4. Validate required variables
const requiredVariables = [
  'BASE_URL',
  'API_BASE_URL',
  'AUTH_BASE_URL'
];

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    throw new Error(
      `Missing ${variable} in ${envFilePath}`
    );
  }
}

// 5. Display environment details
console.log('--------------------------------');
console.log('Environment:', environment.toUpperCase());
console.log('BASE_URL:', process.env.BASE_URL);
console.log('API_BASE_URL:', process.env.API_BASE_URL);
console.log('AUTH_BASE_URL:', process.env.AUTH_BASE_URL);
console.log('--------------------------------');

export default defineConfig({

  // Test directory
  testDir: './tests',

  fullyParallel: true,

  timeout: 60000,

  expect: {
    timeout: 15000
  },

  // Retry and parallel execution
  retries: 0,
  workers: process.env.CI ? 2 : 3,

  // 6. Reporting configuration
  reporter: [
    ['list'],

    ['html', {
      outputFolder: 'playwright-report',
      open: 'never'
    }],

    ['allure-playwright'],

    ['./pages/reporters/customHtmlReporter.ts']
  ],

  // 7. Browser configuration
  use: {
    ...devices['Desktop Chrome'],

    baseURL: process.env.BASE_URL,

    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',

    headless: false
  },

  // 8. Browser projects
  projects: [
    {
      name: 'chromium'
    }
  ]
});
