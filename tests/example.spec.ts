import { test } from '@playwright/test';
import {
  attachPassedScreenshot,
  clickElement,
  expectElementVisible,
  expectPageTitle,
  navigateTo,
  parentStep,
} from '../src/utils/allure-helper.js';

const PLAYWRIGHT_URL = 'https://playwright.dev/';

test('Verify Playwright homepage title', async ({ page }) => {
  await parentStep('Open Playwright homepage', async () => {
    await navigateTo(page, PLAYWRIGHT_URL, 'Navigate to Playwright homepage');
  });

  await parentStep('Verify page title contains "Playwright"', async () => {
    await expectPageTitle(page, /Playwright/);
    await attachPassedScreenshot(page, 'Passed - Playwright Homepage Title Verified');
  });
});

test('Navigate to Installation guide via Get started link', async ({ page }) => {
  const getStartedLink = page.getByRole('link', { name: 'Get started' });
  const installationHeading = page.getByRole('heading', { name: 'Installation' });

  await parentStep('Open Playwright homepage', async () => {
    await navigateTo(page, PLAYWRIGHT_URL, 'Navigate to Playwright homepage');
  });

  await parentStep('Click "Get started" navigation link', async () => {
    await clickElement(getStartedLink, '"Get started" link');
  });

  await parentStep('Verify Installation heading is visible', async () => {
    await expectElementVisible(installationHeading, '"Installation" heading');
    await attachPassedScreenshot(page, 'Passed - Installation Guide Opened');
  });
});
