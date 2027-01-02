import { test } from '@playwright/test';
import {
  attachPassedScreenshot,
  expectElementHasText,
  expectElementVisible,
  expectPageTitle,
  navigateTo,
  parentStep,
} from '../src/utils/allure-helper.js';

const EXAMPLE_URL = 'https://example.com';

test('Exercise 1: Verify Example Domain page title', async ({ page }) => {
  await parentStep('Open Example Domain website', async () => {
    await navigateTo(page, EXAMPLE_URL, 'Navigate to Example Domain');
  });

  await parentStep('Verify page title equals "Example Domain"', async () => {
    await expectPageTitle(page, 'Example Domain');
    await attachPassedScreenshot(page, 'Final Screenshot - Title Verified');
  });
});

test('Exercise 2: Open Example Domain homepage', async ({ page }) => {
  await parentStep('Open Example Domain homepage', async () => {
    await navigateTo(page, EXAMPLE_URL, 'Navigate to Example Domain');
    await attachPassedScreenshot(page, 'Final Screenshot - Homepage Opened');
  });
});

test('Exercise 3: Verify Learn more link is visible', async ({ page }) => {
  const learnMoreLink = page.getByRole('link', { name: 'Learn more' });

  await parentStep('Open Example Domain website', async () => {
    await navigateTo(page, EXAMPLE_URL, 'Navigate to Example Domain');
  });

  await parentStep('Verify "Learn more" link is visible', async () => {
    await expectElementVisible(learnMoreLink, '"Learn more" link');
    await attachPassedScreenshot(page, 'Final Screenshot - Learn More Link Visible');
  });
});

test.describe('Example Domain verification suite', () => {
  test('Verify page title', async ({ page }) => {
    await parentStep('Open Example Domain website', async () => {
      await navigateTo(page, EXAMPLE_URL, 'Navigate to Example Domain');
    });

    await parentStep('Verify page title equals "Example Domain"', async () => {
      await expectPageTitle(page, 'Example Domain');
      await attachPassedScreenshot(page, 'Final Screenshot - Title Verified');
    });
  });

  test('Verify Learn more link visibility', async ({ page }) => {
    const learnMoreLink = page.getByRole('link', { name: 'Learn more' });

    await parentStep('Open Example Domain website', async () => {
      await navigateTo(page, EXAMPLE_URL, 'Navigate to Example Domain');
    });

    await parentStep('Verify "Learn more" link is visible', async () => {
      await expectElementVisible(learnMoreLink, '"Learn more" link');
      await attachPassedScreenshot(page, 'Final Screenshot - Learn More Link Visible');
    });
  });
});

test('Exercise 5: Open Example website and check title in steps', async ({
  page,
}) => {
  await parentStep('Step 1: Open Example Domain website', async () => {
    await navigateTo(page, EXAMPLE_URL, 'Navigate to Example Domain');
  });

  await parentStep('Step 2: Verify page title equals "Example Domain"', async () => {
    await expectPageTitle(page, 'Example Domain');
    await attachPassedScreenshot(page, 'Final Screenshot - Title Verified');
  });
});

test.describe('Example website grouped step suite', () => {
  test('Verify title with steps', async ({ page }) => {
    await parentStep('Step 1: Open Example Domain website', async () => {
      await navigateTo(page, EXAMPLE_URL, 'Navigate to Example Domain');
    });

    await parentStep('Step 2: Verify page title equals "Example Domain"', async () => {
      await expectPageTitle(page, 'Example Domain');
      await attachPassedScreenshot(page, 'Final Screenshot - Title Verified');
    });
  });

  test('Verify Learn more link text with steps', async ({ page }) => {
    const learnMoreLink = page.getByRole('link', { name: 'Learn more' });

    await parentStep('Step 1: Open Example Domain website', async () => {
      await navigateTo(page, EXAMPLE_URL, 'Navigate to Example Domain');
    });

    await parentStep('Step 2: Verify link text equals "Learn more"', async () => {
      await expectElementHasText(learnMoreLink, 'Learn more', '"Learn more" link');
      await attachPassedScreenshot(page, 'Final Screenshot - Link Text Verified');
    });
  });
});
