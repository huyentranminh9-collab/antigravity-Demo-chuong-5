import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import { clickElement } from '../utils/allure-helper.js';

export class MaterialHomePage extends BasePage {
  readonly url = 'https://material.playwrightvn.com/';
  readonly registerPageLink: Locator;
  readonly productPageLink: Locator;
  readonly todoPageLink: Locator;
  readonly personalNotesPageLink: Locator;

  constructor(page: Page) {
    super(page);
    this.registerPageLink = page.locator('//a[@href="01-xpath-register-page.html"]');
    this.productPageLink = page.locator('//a[@href="02-xpath-product-page.html"]');
    this.todoPageLink = page.locator('//a[@href="03-xpath-todo-list.html"]');
    this.personalNotesPageLink = page.locator(
      '//a[@href="04-xpath-personal-notes.html"]',
    );
  }

  async navigate(): Promise<void> {
    await this.openUrl(this.url, 'Open Material Playwright home page');
  }

  async openRegisterPage(): Promise<void> {
    await clickElement(this.registerPageLink, '"Lesson 1: Register Page" link');
  }

  async openProductPage(): Promise<void> {
    await clickElement(this.productPageLink, '"Lesson 2: Product Page" link');
  }

  async openTodoPage(): Promise<void> {
    await clickElement(this.todoPageLink, '"Lesson 3: Todo Page" link');
  }

  async openPersonalNotesPage(): Promise<void> {
    await clickElement(
      this.personalNotesPageLink,
      '"Lesson 4: Personal Notes" link',
    );
  }
}
