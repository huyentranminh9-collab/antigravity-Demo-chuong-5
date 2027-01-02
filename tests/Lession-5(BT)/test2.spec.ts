import { test } from '@playwright/test';
import { MaterialHomePage } from '../../src/pages/material-home.page.js';
import { ProductPage } from '../../src/pages/product.page.js';
import { parentStep } from '../../src/utils/allure-helper.js';

test('Exercise 2: Product page', async ({ page }) => {
  const homePage = new MaterialHomePage(page);
  const productPage = new ProductPage(page);

  await parentStep('Navigate to Material Playwright home page', async () => {
    await homePage.navigate();
  });

  await parentStep('Open Product Page from lesson menu', async () => {
    await homePage.openProductPage();
  });

  await parentStep(
    'Add 2 items of Product 1 to cart',
    async () => {
      await productPage.addProduct(1, 2);
    },
    { productId: 1, quantity: 2 },
  );

  await parentStep(
    'Add 3 items of Product 2 to cart',
    async () => {
      await productPage.addProduct(2, 3);
    },
    { productId: 2, quantity: 3 },
  );

  await parentStep(
    'Add 1 item of Product 3 to cart and verify cart',
    async () => {
      await productPage.addProduct(3, 1);
      await productPage.verifyCartHasItems();
      await productPage.captureFinalScreenshot('Passed - Shopping Cart Updated');
    },
    { productId: 3, quantity: 1 },
  );
});
