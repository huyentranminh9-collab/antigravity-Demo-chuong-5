import { type Page } from '@playwright/test';
import {
  attachPassedScreenshot,
  navigateTo,
} from '../utils/allure-helper.js';

export class BasePage {
  constructor(protected readonly page: Page) {}

  async openUrl(url: string, description = 'Open page'): Promise<void> {
    await navigateTo(this.page, url, description);
  }

  async captureFinalScreenshot(
    name = 'Passed - Final State Screenshot',
  ): Promise<void> {
    await attachPassedScreenshot(this.page, name);
  }
}
