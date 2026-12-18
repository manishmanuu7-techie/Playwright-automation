
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  async checkout(productName: string): Promise<void> {

    // 1. Navigate to Cart
    await this.click(
      this.page.getByRole('link', { name: 'Cart' })
    );

    // 2. Verify product is available in cart
    await this.verifyText(
      this.page.locator('#cart_info'),
      productName
    );

    // 3. Proceed to checkout
    await this.click(
      this.page.getByText('Proceed To Checkout', {
        exact: true
      })
    );

    // 4. Verify checkout address details
    await this.verifyVisible(
      this.page.getByText('Address Details', {
        exact: true
      })
    );
  }
}
