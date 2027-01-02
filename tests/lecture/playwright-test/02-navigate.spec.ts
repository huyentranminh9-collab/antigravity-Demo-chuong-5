import { test } from '@playwright/test';
import {
  attachPassedScreenshot,
  checkOption,
  clickElement,
  expectCheckboxChecked,
  fillField,
  hoverElement,
  navigateTo,
  parentStep,
  selectDropdownOption,
  typeField,
  uncheckOption,
  uploadFile,
} from '../../../src/utils/allure-helper.js';

const MOUSE_URL = 'https://material.playwrightvn.com/018-mouse.html';
const REGISTER_URL = 'https://material.playwrightvn.com/01-xpath-register-page.html';

test('Basic mouse page navigation', async ({ page }) => {
  await parentStep('Open mouse actions practice page', async () => {
    await navigateTo(page, MOUSE_URL, 'Navigate to Mouse Actions page');
    await attachPassedScreenshot(page, 'Final Screenshot - Mouse Actions Page');
  });
});

test('Fill username input', async ({ page }) => {
  const usernameInput = page.locator('//input[@id="username"]');

  await parentStep('Open Register page', async () => {
    await navigateTo(page, REGISTER_URL, 'Navigate to Register page');
  });

  await parentStep('Enter username into input field', async () => {
    await fillField(usernameInput, 'udemy@gmail.com', 'Username input');
    await attachPassedScreenshot(page, 'Final Screenshot - Username Filled');
  });
});

test('Type username sequentially', async ({ page }) => {
  const usernameInput = page.locator('//input[@id="username"]');

  await parentStep('Open Register page', async () => {
    await navigateTo(page, REGISTER_URL, 'Navigate to Register page');
  });

  await parentStep('Type username character by character', async () => {
    await typeField(usernameInput, 'hello@gmail.com', 'Username input', 50);
    await attachPassedScreenshot(page, 'Final Screenshot - Username Typed');
  });
});

test('Toggle radio buttons and checkboxes', async ({ page }) => {
  const femaleRadio = page.locator("//input[@id='female']");
  const readingCheckbox = page.locator("//input[@id='reading']");
  const travelingCheckbox = page.locator("//input[@id='traveling']");

  await parentStep('Open Register page', async () => {
    await navigateTo(page, REGISTER_URL, 'Navigate to Register page');
  });

  await parentStep('Select gender and hobbies checkboxes', async () => {
    await checkOption(femaleRadio, 'Female gender radio button');
    await checkOption(readingCheckbox, 'Reading hobby checkbox');
    await checkOption(travelingCheckbox, 'Traveling hobby checkbox');
    await uncheckOption(readingCheckbox, 'Reading hobby checkbox');
  });

  await parentStep('Verify Traveling checkbox remains checked', async () => {
    await expectCheckboxChecked(travelingCheckbox, 'Traveling hobby checkbox');
    await attachPassedScreenshot(page, 'Final Screenshot - Checkboxes Updated');
  });
});

test('Select single and multiple dropdown options', async ({ page }) => {
  const countrySelect = page.locator("//select[@name='country']");
  const interestsSelect = page.locator("//select[@name='interests']");

  await parentStep('Open Register page', async () => {
    await navigateTo(page, REGISTER_URL, 'Navigate to Register page');
  });

  await parentStep('Select country and multiple interests', async () => {
    await selectDropdownOption(countrySelect, 'canada', 'Country dropdown');
    await selectDropdownOption(
      interestsSelect,
      ['art', 'music'],
      'Interests multi-select dropdown',
    );
    await attachPassedScreenshot(page, 'Final Screenshot - Dropdowns Selected');
  });
});

test('Fill registration date and submit form', async ({ page }) => {
  const usernameInput = page.locator("//input[@id='username']");
  const emailInput = page.locator("//input[@id='email']");
  const dobInput = page.locator("//input[@id='dob']");
  const submitButton = page.locator("//button[@type='submit']");

  await parentStep('Open Register page', async () => {
    await navigateTo(page, REGISTER_URL, 'Navigate to Register page');
  });

  await parentStep('Fill user details and date of birth', async () => {
    await fillField(usernameInput, 'udemy', 'Username input');
    await fillField(emailInput, 'udemy@gmail.com', 'Email input');
    await fillField(dobInput, '2024-01-30', 'Date of Birth input');
  });

  await parentStep('Submit registration form', async () => {
    await clickElement(submitButton, 'Register submit button');
    await attachPassedScreenshot(page, 'Final Screenshot - Form Submitted');
  });
});

test('Upload profile file and hover tooltip', async ({ page }) => {
  const profileInput = page.locator('//input[@id="profile"]');
  const tooltip = page.locator('//div[@class="tooltip"]');

  await parentStep('Open Register page', async () => {
    await navigateTo(page, REGISTER_URL, 'Navigate to Register page');
  });

  await parentStep('Upload file and hover over tooltip', async () => {
    await uploadFile(
      profileInput,
      'tests/lecture/playwright-test/a1.txt',
      'Profile picture input',
    );
    await hoverElement(tooltip, 'Newsletter tooltip');
    await attachPassedScreenshot(page, 'Final Screenshot - File and Hover Done');
  });
});
