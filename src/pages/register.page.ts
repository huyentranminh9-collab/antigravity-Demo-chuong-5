import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import {
  checkOption,
  clickElement,
  expectElementVisible,
  fillField,
  hoverElement,
  selectDropdownOption,
} from '../utils/allure-helper.js';

export interface RegistrationData {
  username: string;
  email: string;
  country: string;
  dateOfBirth: string;
  bio: string;
}

export class RegisterPage extends BasePage {
  readonly usernameInput: Locator;
  readonly emailInput: Locator;
  readonly maleRadio: Locator;
  readonly readingCheckbox: Locator;
  readonly travelingCheckbox: Locator;
  readonly countrySelect: Locator;
  readonly dobInput: Locator;
  readonly bioTextarea: Locator;
  readonly tooltipBox: Locator;
  readonly newsletterCheckbox: Locator;
  readonly submitButton: Locator;
  readonly registeredTableRow: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('//input[@id="username"]');
    this.emailInput = page.locator('//input[@id="email"]');
    this.maleRadio = page.locator('//input[@id="male"]');
    this.readingCheckbox = page.locator('//input[@id="reading"]');
    this.travelingCheckbox = page.locator('//input[@id="traveling"]');
    this.countrySelect = page.locator('//select[@id="country"]');
    this.dobInput = page.locator('//input[@id="dob"]');
    this.bioTextarea = page.locator('//textarea[@id="bio"]');
    this.tooltipBox = page.locator('//div[@class="tooltip"]');
    this.newsletterCheckbox = page.locator('//input[@id="newsletter"]');
    this.submitButton = page.locator('//button[@type="submit"]');
    this.registeredTableRow = page.locator('//table[@id="userTable"]/tbody/tr').first();
  }

  async fillRegistrationForm(data: RegistrationData): Promise<void> {
    await fillField(this.usernameInput, data.username, 'Username field');
    await fillField(this.emailInput, data.email, 'Email field');
    await checkOption(this.maleRadio, 'Male gender');
    await checkOption(this.readingCheckbox, 'Reading hobby');
    await checkOption(this.travelingCheckbox, 'Traveling hobby');
    await selectDropdownOption(this.countrySelect, data.country, 'Country dropdown');
    await fillField(this.dobInput, data.dateOfBirth, 'Date of Birth field');
    await fillField(this.bioTextarea, data.bio, 'Biography field');
    await hoverElement(this.tooltipBox, 'Newsletter tooltip');
    await checkOption(this.newsletterCheckbox, 'Newsletter subscription');
  }

  async submitRegistration(): Promise<void> {
    await clickElement(this.submitButton, 'the Register button');
  }

  async verifyRegistrationSubmitted(): Promise<void> {
    await expectElementVisible(
      this.registeredTableRow,
      'the newly registered user in the table',
    );
  }
}
