import { test } from '@playwright/test';
import { MaterialHomePage } from '../../src/pages/material-home.page.js';
import {
  RegisterPage,
  type RegistrationData,
} from '../../src/pages/register.page.js';
import { parentStep } from '../../src/utils/allure-helper.js';

const registrationData: RegistrationData = {
  username: 'Playwright Vietnam',
  email: 'playwrightvietnam@gmail.com',
  country: 'usa',
  dateOfBirth: '2024-05-12',
  bio: 'Đây là lớp Playwright k8',
};

test('Exercise 1: Register page', async ({ page }) => {
  const homePage = new MaterialHomePage(page);
  const registerPage = new RegisterPage(page);

  await parentStep('Navigate to Material Playwright home page', async () => {
    await homePage.navigate();
  });

  await parentStep('Open Register Page from lesson menu', async () => {
    await homePage.openRegisterPage();
  });

  await parentStep(
    'Fill out all registration form fields',
    async () => {
      await registerPage.fillRegistrationForm(registrationData);
    },
    {
      username: registrationData.username,
      email: registrationData.email,
      country: registrationData.country,
      dateOfBirth: registrationData.dateOfBirth,
    },
  );

  await parentStep('Submit registration form and verify result', async () => {
    await registerPage.submitRegistration();
    await registerPage.verifyRegistrationSubmitted();
    await registerPage.captureFinalScreenshot('Passed - Register Page Submitted');
  });
});
