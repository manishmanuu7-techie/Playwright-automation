
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  async login(email: string, password: string): Promise<void> {

    // 1. Navigate to Login page
    await this.navigate('/login');

    // 2. Verify Login heading
    await this.verifyVisible(
      this.page.getByRole('heading', {
        name: 'Login to your account',
        exact: true
      })
    );

    // 3. Enter Email
    await this.fill(
      this.page.locator('[data-qa="login-email"]'),
      email,
      'Login Email'
    );

    // 4. Enter Password
    await this.fill(
      this.page.locator('[data-qa="login-password"]'),
      password,
      'Login Password'
    );

    // 5. Click Login button
    await this.click(
      this.page.locator('[data-qa="login-button"]')
    );

    // 6. Verify successful login
    await this.verifyVisible(
      this.page.getByText('Logged in as')
    );
  }

  async logout(): Promise<void> {

    // 7. Click Logout
    await this.click(
      this.page.getByRole('link', {
        name: 'Logout'
      })
    );
  }
}
