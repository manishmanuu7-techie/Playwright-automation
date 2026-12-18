
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface PaymentDetails {
  name: string;
  cardNumber: string;
  cvc: string;
  expiryMonth: string;
  expiryYear: string;
}

export class CheckoutPage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  async placeOrder(
    comment: string,
    payment: PaymentDetails
  ): Promise<void> {

    // 1. Enter order comment
    await this.fill(
      this.page.locator('textarea[name="message"]'),
      comment,
      'Order Comment'
    );

    // 2. Click Place Order
    await this.click(
      this.page.getByRole('link', { name: 'Place Order' })
    );

    // 3. Enter payment details
    await this.fill(
      this.page.locator('[data-qa="name-on-card"]'),
      payment.name,
      'Name on Card'
    );

    await this.fill(
      this.page.locator('[data-qa="card-number"]'),
      payment.cardNumber,
      'Card Number'
    );

    await this.fill(
      this.page.locator('[data-qa="cvc"]'),
      payment.cvc,
      'CVC'
    );

    await this.fill(
      this.page.locator('[data-qa="expiry-month"]'),
      payment.expiryMonth,
      'Expiry Month'
    );

    await this.fill(
      this.page.locator('[data-qa="expiry-year"]'),
      payment.expiryYear,
      'Expiry Year'
    );

    // 4. Submit payment
    await this.click(
      this.page.locator('[data-qa="pay-button"]')
    );

    // 5. Verify successful order
    await this.verifyVisible(
      this.page.getByText(
        'Congratulations! Your order has been confirmed!',
        { exact: false }
      )
    );
  }
}
