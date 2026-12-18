import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  // Navigate to URL
  async navigate(url: string): Promise<void> {
    if (!url || url.trim() === '') {
      throw new Error('Navigation URL is missing.');
    }

    await this.page.goto(url);
  }
  // Fill input field
  async fill(
    locator: Locator,
    value: string | undefined | null,
    fieldName = 'Unknown field'
  ): Promise<void> {
    if (
      value === undefined ||
      value === null ||
      typeof value !== 'string' ||
      value.trim() === ''
    ) {
      throw new Error(
        `Missing test data for: ${fieldName}. Please check your test data configuration.`
      );
    }

    await expect(locator).toBeVisible();
    await locator.fill(value);
  }

  // Click element
  async click(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
    await locator.click();
  }

  // Get text from element
  async getText(locator: Locator): Promise<string> {
    await expect(locator).toBeVisible();
    return (await locator.innerText()).trim();
  }

  // Verify element is visible
  async verifyVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  // Verify element text
  async verifyText(
    locator: Locator,
    expectedText: string
  ): Promise<void> {
    await expect(locator).toContainText(expectedText);
  }

  // Verify page title
  async verifyTitle(expectedTitle: string): Promise<void> {
    await expect(this.page).toHaveTitle(expectedTitle);
  }

  // Wait for page load
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }
}
