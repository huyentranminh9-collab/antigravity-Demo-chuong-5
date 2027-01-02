import { expect, type Locator, type Page } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { ContentType } from 'allure-js-commons';

export type StepParams = Record<string, string | number | boolean>;

const MAX_INLINE_VALUE_LENGTH = 80;

/**
 * Extracts a clean, readable locator expression from a Playwright Locator instance.
 */
export function formatLocator(locator: Locator): string {
  const raw = locator.toString();

  // Handle chained locator('.first()') / '.last()' / '.nth(n)' cleanly
  const chainedMatch = raw.match(
    /^locator\((['"])(.*)\1\)\.(first\(\)|last\(\)|nth\(\d+\))$/,
  );
  if (chainedMatch) {
    return `${chainedMatch[2]} [${chainedMatch[3]}]`;
  }

  const simpleMatch = raw.match(/^locator\((['"])(.*)\1\)$/);
  if (simpleMatch) {
    return simpleMatch[2];
  }

  return raw;
}

/**
 * Formats step parameters into a compact inline label for the Allure step name.
 */
function formatInlineParams(params?: StepParams): string {
  if (!params || Object.keys(params).length === 0) {
    return '';
  }

  const parts = Object.entries(params).map(([key, rawValue]) => {
    const str = String(rawValue);
    const display =
      str.length > MAX_INLINE_VALUE_LENGTH
        ? `${str.slice(0, MAX_INLINE_VALUE_LENGTH - 3)}...`
        : str;
    return `${key}: ${display}`;
  });

  return ` [${parts.join(' | ')}]`;
}

/**
 * Attaches full key/value parameters to the currently active Allure step.
 */
async function attachStepParams(
  context: allure.StepContext,
  params?: StepParams,
): Promise<void> {
  if (!params) {
    return;
  }
  for (const [key, value] of Object.entries(params)) {
    await context.parameter(key, String(value));
  }
}

/**
 * Runs a parent business step in the Allure Test Body with inline parameters.
 */
export async function parentStep<T>(
  name: string,
  body: () => Promise<T>,
  params?: StepParams,
): Promise<T> {
  const displayName = `${name}${formatInlineParams(params)}`;
  return allure.step(displayName, async (context) => {
    await attachStepParams(context, params);
    return body();
  });
}

/**
 * Runs a detailed child step inside a parent step with inline locator and parameters.
 */
export async function detailStep<T>(
  name: string,
  body: () => Promise<T>,
  params?: StepParams,
): Promise<T> {
  const displayName = `${name}${formatInlineParams(params)}`;
  return allure.step(displayName, async (context) => {
    await attachStepParams(context, params);
    return body();
  });
}

/**
 * Navigates to a target URL as a readable English step with inline URL parameter.
 */
export async function navigateTo(
  page: Page,
  url: string,
  description = 'Open website',
): Promise<void> {
  await detailStep(
    description,
    async () => {
      await page.goto(url);
    },
    { url },
  );
}

/**
 * Clicks an element as a readable English step with inline locator and options.
 */
export async function clickElement(
  locator: Locator,
  elementName: string,
  options?: Parameters<Locator['click']>[0],
): Promise<void> {
  const loc = formatLocator(locator);
  const params: StepParams = { locator: loc };
  if (options?.clickCount) {
    params.clickCount = options.clickCount;
  }

  await detailStep(
    `Click ${elementName}`,
    async () => {
      await locator.click(options);
    },
    params,
  );
}

/**
 * Fills an input or textarea as a readable English step with inline locator and value.
 */
export async function fillField(
  locator: Locator,
  value: string,
  fieldName: string,
): Promise<void> {
  const loc = formatLocator(locator);
  await detailStep(
    `Enter value into ${fieldName}`,
    async () => {
      await locator.fill(value);
    },
    { locator: loc, value },
  );
}

/**
 * Types text character by character with inline locator, value, and delay.
 */
export async function typeField(
  locator: Locator,
  value: string,
  fieldName: string,
  delay?: number,
): Promise<void> {
  const loc = formatLocator(locator);
  const params: StepParams = { locator: loc, value };
  if (delay !== undefined) {
    params.delayMs = delay;
  }
  await detailStep(
    `Type value sequentially into ${fieldName}`,
    async () => {
      await locator.pressSequentially(
        value,
        delay !== undefined ? { delay } : undefined,
      );
    },
    params,
  );
}

/**
 * Uploads a file as a readable English step with inline locator and filePath.
 */
export async function uploadFile(
  locator: Locator,
  filePath: string,
  fieldName: string,
): Promise<void> {
  const loc = formatLocator(locator);
  await detailStep(
    `Upload file to ${fieldName}`,
    async () => {
      await locator.setInputFiles(filePath);
    },
    { locator: loc, filePath },
  );
}

/**
 * Checks a radio button or checkbox with inline locator and checked state.
 */
export async function checkOption(
  locator: Locator,
  optionName: string,
): Promise<void> {
  const loc = formatLocator(locator);
  await detailStep(
    `Select ${optionName}`,
    async () => {
      await locator.check();
    },
    { locator: loc, checked: true },
  );
}

/**
 * Unchecks a checkbox with inline locator and checked state.
 */
export async function uncheckOption(
  locator: Locator,
  optionName: string,
): Promise<void> {
  const loc = formatLocator(locator);
  await detailStep(
    `Unselect ${optionName}`,
    async () => {
      await locator.uncheck();
    },
    { locator: loc, checked: false },
  );
}

/**
 * Selects one or multiple options from a dropdown with inline locator and value.
 */
export async function selectDropdownOption(
  locator: Locator,
  value: string | string[],
  fieldName: string,
): Promise<void> {
  const loc = formatLocator(locator);
  const displayValue = Array.isArray(value) ? value.join(', ') : value;
  await detailStep(
    `Choose option from ${fieldName}`,
    async () => {
      await locator.selectOption(value);
    },
    { locator: loc, value: displayValue },
  );
}

/**
 * Hovers over an element with inline locator.
 */
export async function hoverElement(
  locator: Locator,
  elementName: string,
): Promise<void> {
  const loc = formatLocator(locator);
  await detailStep(
    `Hover over ${elementName}`,
    async () => {
      await locator.hover();
    },
    { locator: loc },
  );
}

/**
 * Verifies that an element is visible with inline locator and expectation.
 */
export async function expectElementVisible(
  locator: Locator,
  elementName: string,
): Promise<void> {
  const loc = formatLocator(locator);
  await detailStep(
    `Verify ${elementName} is displayed`,
    async () => {
      await expect(locator).toBeVisible();
    },
    { locator: loc, expected: 'visible' },
  );
}

/**
 * Verifies that an element matches expected text with inline locator and expectedText.
 */
export async function expectElementHasText(
  locator: Locator,
  expectedText: string | RegExp,
  elementName: string,
): Promise<void> {
  const loc = formatLocator(locator);
  const expected = expectedText.toString();
  await detailStep(
    `Verify ${elementName} displays expected text`,
    async () => {
      await expect(locator).toHaveText(expectedText);
    },
    { locator: loc, expectedText: expected },
  );
}

/**
 * Verifies that a checkbox or radio button is selected with inline locator.
 */
export async function expectCheckboxChecked(
  locator: Locator,
  optionName: string,
): Promise<void> {
  const loc = formatLocator(locator);
  await detailStep(
    `Verify ${optionName} stays selected`,
    async () => {
      await expect(locator).toBeChecked();
    },
    { locator: loc, expected: 'checked' },
  );
}

/**
 * Verifies the count of matching elements with inline locator and expectedCount.
 */
export async function expectElementCount(
  locator: Locator,
  expectedCount: number,
  elementName: string,
): Promise<void> {
  const loc = formatLocator(locator);
  await detailStep(
    `Verify ${elementName} count`,
    async () => {
      await expect(locator).toHaveCount(expectedCount);
    },
    { locator: loc, expectedCount },
  );
}

/**
 * Verifies that the page title matches an expected string or regex.
 */
export async function expectPageTitle(
  page: Page,
  expectedTitle: string | RegExp,
): Promise<void> {
  const expectedText = expectedTitle.toString();
  await detailStep(
    'Verify page title',
    async () => {
      await expect(page).toHaveTitle(expectedTitle);
    },
    { expectedTitle: expectedText },
  );
}

/**
 * Verifies that the current page URL matches an expected string or regex.
 */
export async function expectPageUrl(
  page: Page,
  expectedUrl: string | RegExp,
): Promise<void> {
  const expected = expectedUrl.toString();
  await detailStep(
    'Verify current page URL',
    async () => {
      await expect(page).toHaveURL(expectedUrl);
    },
    { expectedUrl: expected },
  );
}

/**
 * Captures and attaches a full-page PNG screenshot inside a readable child step.
 * Call this inside the final step of a passing test case.
 */
export async function attachPassedScreenshot(
  page: Page,
  name = 'Final Screenshot (Passed)',
): Promise<void> {
  await detailStep(
    `Save final screenshot: ${name}`,
    async () => {
      const screenshot = await page.screenshot({ fullPage: true });
      await allure.attachment(name, screenshot, ContentType.PNG);
    },
    { attachmentType: 'image/png', fullPage: true },
  );
}
