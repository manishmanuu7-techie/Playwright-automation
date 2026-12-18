
import { test as base, expect } from '@playwright/test';
import type { APIRequestContext } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

import { AutomationExerciseApi } from '../api/AutomationExerciseApi';
import { TokenAuthApi } from '../api/TokenAuthApi';

import { env } from '../config/env';

type Fixtures = {
  loginPage: LoginPage;
  productPage: ProductPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  shopApi: AutomationExerciseApi;
  tokenAuthApi: TokenAuthApi;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  shopApi: async ({ playwright }, use) => {

    let context: APIRequestContext | undefined;

    try {
      context = await playwright.request.newContext({
        baseURL: env.apiBaseUrl,
        extraHTTPHeaders: {
          Accept: 'application/json'
        }
      });
      await use(new AutomationExerciseApi(context));
    } finally {
      await context?.dispose();
    }
  },
  tokenAuthApi: async ({ playwright }, use) => {
    let context: APIRequestContext | undefined;
    try {
      context = await playwright.request.newContext({
        baseURL: env.authBaseUrl,
        extraHTTPHeaders: {
          Accept: 'application/json'
        }
      });
      await use(new TokenAuthApi(context));
    } finally {
      await context?.dispose();
    }
  }
});
export { expect };
