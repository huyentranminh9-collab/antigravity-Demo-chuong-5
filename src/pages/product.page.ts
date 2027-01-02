import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import { clickElement, expectElementVisible } from '../utils/allure-helper.js';

export class ProductPage extends BasePage {
  readonly cartItems: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.locator('//tbody[@id="cart-items"]/tr');
  }

  getAddToCartButton(productId: number): Locator {
    return this.page.locator(`//button[@data-product-id="${productId}"]`);
  }

  async addProduct(productId: number, quantity: number): Promise<void> {
    const button = this.getAddToCartButton(productId);
    await clickElement(button, `Add to cart button for Product ${productId}`, {
      clickCount: quantity,
    });
  }

  async verifyCartHasItems(): Promise<void> {
    await expectElementVisible(this.cartItems.first(), 'Cart item row');
  }
}
