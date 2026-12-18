import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';


export class ProductPage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  async addProductToCart(productName: string): Promise<void> {

    // 1. Open Products page
    await this.click(
      this.page.getByRole('link', { name: 'Products' })
    );

    // 2. Verify Products page
    await this.verifyVisible(
      this.page.getByRole('heading', {
        name: 'All Products',
        exact: true
      })
    );

    // 3. Search product
    await this.fill(
      this.page.locator('#search_product'),
      productName,
      'Product Name'
    );

    await this.click(
      this.page.locator('#submit_search')
    );

    // 4. Verify search results
    await this.verifyVisible(
      this.page.getByRole('heading', {
        name: 'Searched Products',
        exact: true
      })
    );

    // 5. Find matching product card
    const productCard = this.page
      .locator('.product-image-wrapper')
      .filter({
        has: this.page.locator('.productinfo p').getByText(
          productName,
          { exact: true }
        )
      })
      .first();

    await this.verifyVisible(productCard);

    // 6. Click Add to Cart
    await this.click(
      productCard.locator('.productinfo a.add-to-cart')
    );

    // 7. Verify Added modal is visible
    const addedModal = this.page.locator('.modal-title')
      .filter({ hasText: /^Added!$/ });

    await this.verifyVisible(addedModal);

    // 8. Click Continue Shopping
    await this.click(
      this.page.getByRole('button', {
        name: 'Continue Shopping'
      })
    );

    // 9. Wait until modal closes
    await expect(addedModal).toBeHidden();
  }
}
