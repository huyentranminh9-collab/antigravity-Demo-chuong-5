import { test } from '@playwright/test';
import {
  attachPassedScreenshot,
  clickElement,
  expectElementVisible,
  expectPageTitle,
  navigateTo,
  parentStep,
} from '../src/utils/allure-helper.js';

const GOOGLE_URL = 'https://www.google.com';
const REGISTER_URL = 'https://material.playwrightvn.com/01-xpath-register-page.html';

test('Navigate to Google homepage', async ({ page }) => {
  await parentStep('Open Google homepage', async () => {
    await navigateTo(page, GOOGLE_URL, 'Navigate to Google');
    await attachPassedScreenshot(page, 'Final Screenshot - Google Homepage');
  });
});

test('Verify Google homepage title', async ({ page }) => {
  await parentStep('Open Google homepage', async () => {
    await navigateTo(page, GOOGLE_URL, 'Navigate to Google');
  });

  await parentStep('Verify page title is "Google"', async () => {
    await expectPageTitle(page, 'Google');
    await attachPassedScreenshot(page, 'Final Screenshot - Google Title Verified');
  });
});

test('Verify Register page username field is visible', async ({ page }) => {
  const usernameInput = page.locator("//input[@id='username']");

  await parentStep('Open Register page', async () => {
    await navigateTo(page, REGISTER_URL, 'Navigate to Register page');
  });

  await parentStep('Verify username input is visible', async () => {
    await expectElementVisible(usernameInput, 'Username input');
    await attachPassedScreenshot(page, 'Final Screenshot - Register Page Loaded');
  });
});

test('Click Register submit button', async ({ page }) => {
  const submitButton = page.locator('//button[@type="submit"]');

  await parentStep('Open Register page', async () => {
    await navigateTo(page, REGISTER_URL, 'Navigate to Register page');
  });

  await parentStep('Click Register submit button', async () => {
    await clickElement(submitButton, 'Register submit button');
    await attachPassedScreenshot(page, 'Final Screenshot - Register Clicked');
  });
});
