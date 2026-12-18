import { test, expect } from '../fixtures/baseFixture';
import { createUniqueUser, testData } from '../utils/testData';

test('API creates user -> UI login and shopping -> checkout',

  async ({
    shopApi,
    loginPage,
    productPage,
    cartPage,
    checkoutPage
  }, testInfo) => {

    // 1. Generate unique user
    const user = createUniqueUser(
      testInfo.workerIndex,
      testInfo.title
    );

    // 2. API: Create account
    await shopApi.createAccount(user);

    // 3. API: Verify account
    await shopApi.verifyLogin(
      user.email,
      user.password
    );

    // 4. API: Get products
    const products = await shopApi.getProducts();

    expect(products.length).toBeGreaterThan(0);

    // 5. UI: Login
    await loginPage.login(
      user.email,
      user.password
    );

    // 6. UI: Add product to cart
    await productPage.addProductToCart(
      testData.productName
    );

    // 7. UI: Checkout
    await cartPage.checkout(
      testData.productName
    );

    // 8. UI: Place order
    await checkoutPage.placeOrder(
      testData.comment,
      testData.payment
    );

  }
);
