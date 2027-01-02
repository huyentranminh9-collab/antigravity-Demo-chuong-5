import { test } from '@playwright/test';
import {
  attachPassedScreenshot,
  clickElement,
  expectElementVisible,
  expectPageUrl,
  fillField,
  navigateTo,
  parentStep,
} from '../../../../src/utils/allure-helper.js';

const LOGIN_URL = 'https://www.saucedemo.com/';

test.describe('Login function', () => {
  test.beforeEach(async ({ page }) => {
    await parentStep('Open SauceDemo login page', async () => {
      await navigateTo(page, LOGIN_URL, 'Navigate to login page');
    });
  });

  test('Login successfully with valid credentials', async ({ page }) => {
    const usernameInput = page.locator('//input[@id="user-name"]');
    const passwordInput = page.locator('//input[@id="password"]');
    const loginButton = page.locator('//input[@id="login-button"]');

    await parentStep('Enter valid credentials and submit login form', async () => {
      await fillField(usernameInput, 'standard_user', 'Username input');
      await fillField(passwordInput, 'secret_sauce', 'Password input');
      await clickElement(loginButton, 'Login button');
    });

    await parentStep('Verify user is redirected to inventory page', async () => {
      await expectPageUrl(page, /inventory/);
      await attachPassedScreenshot(page, 'Final Screenshot - Inventory Page');
    });
  });

  test('Login fails with wrong password', async ({ page }) => {
    const usernameInput = page.locator('//input[@id="user-name"]');
    const passwordInput = page.locator('//input[@id="password"]');
    const loginButton = page.locator('//input[@id="login-button"]');
    const errorMessage = page.locator('//h3[@data-test="error"]');

    await parentStep('Enter invalid password and submit login form', async () => {
      await fillField(usernameInput, 'standard_user', 'Username input');
      await fillField(passwordInput, '1235671', 'Password input');
      await clickElement(loginButton, 'Login button');
    });

    await parentStep('Verify login error message is displayed', async () => {
      await expectElementVisible(errorMessage, 'Login error message');
      await attachPassedScreenshot(page, 'Final Screenshot - Wrong Password Error');
    });
  });

  test('Login fails without username', async ({ page }) => {
    const passwordInput = page.locator('//input[@id="password"]');
    const loginButton = page.locator('//input[@id="login-button"]');
    const errorMessage = page.locator('//h3[@data-test="error"]');

    await parentStep('Submit login form without entering username', async () => {
      await fillField(passwordInput, 'secret_sauce', 'Password input');
      await clickElement(loginButton, 'Login button');
    });

    await parentStep('Verify required username error message is displayed', async () => {
      await expectElementVisible(errorMessage, 'Login error message');
      await attachPassedScreenshot(page, 'Final Screenshot - Missing Username Error');
    });
  });
});
