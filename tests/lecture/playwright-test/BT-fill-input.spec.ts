import { test } from '@playwright/test';
import {
  attachPassedScreenshot,
  expectElementVisible,
  fillField,
  hoverElement,
  navigateTo,
  parentStep,
  uploadFile,
} from '../../../src/utils/allure-helper.js';

const REGISTER_URL = 'https://material.playwrightvn.com/01-xpath-register-page.html';

test('Upload profile file and set date of birth', async ({ page }) => {
  const profileInput = page.locator('//input[@id="profile"]');
  const tooltip = page.locator("//div[@class='tooltip']");
  const dobInput = page.locator('//input[@id="dob"]');

  await parentStep('Open Register page', async () => {
    await navigateTo(page, REGISTER_URL, 'Navigate to Register page');
  });

  await parentStep('Upload file, hover tooltip, and fill date of birth', async () => {
    await uploadFile(
      profileInput,
      'tests/lecture/playwright-test/a1.txt',
      'Profile picture input',
    );
    await hoverElement(tooltip, 'Newsletter tooltip');
    await fillField(dobInput, '2026-12-05', 'Date of Birth input');
    await attachPassedScreenshot(page, 'Final Screenshot - File Uploaded');
  });
});

test('Hover newsletter tooltip to verify message', async ({ page }) => {
  const tooltip = page.locator("//div[@class='tooltip']");
  const tooltipText = page.getByText('Subscribe to our newsletter for updates');

  await parentStep('Open Register page', async () => {
    await navigateTo(page, REGISTER_URL, 'Navigate to Register page');
  });

  await parentStep('Hover over tooltip and verify newsletter message', async () => {
    await hoverElement(tooltip, 'Newsletter tooltip');
    await expectElementVisible(tooltipText, 'Newsletter tooltip message');
    await attachPassedScreenshot(page, 'Final Screenshot - Tooltip Visible');
  });
});
