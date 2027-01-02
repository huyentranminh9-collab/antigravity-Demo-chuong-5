import { test } from '@playwright/test';
import { MaterialHomePage } from '../../src/pages/material-home.page.js';
import { TodoPage } from '../../src/pages/todo.page.js';
import { parentStep } from '../../src/utils/allure-helper.js';

const TOTAL_TODOS = 100;
const EXPECTED_REMAINING_TODOS = 50;

test('Exercise 3: Add 100 todo items and delete odd items', async ({ page }) => {
  test.setTimeout(60000);
  const homePage = new MaterialHomePage(page);
  const todoPage = new TodoPage(page);

  await parentStep('Navigate to Material Playwright home page', async () => {
    await homePage.navigate();
  });

  await parentStep('Open Todo List Page from lesson menu', async () => {
    await homePage.openTodoPage();
  });

  await parentStep(
    `Create ${TOTAL_TODOS} todo items`,
    async () => {
      await todoPage.addTodoItems(TOTAL_TODOS, 'Todo');
    },
    { totalTodos: TOTAL_TODOS, prefix: 'Todo' },
  );

  await parentStep(
    'Delete all odd-numbered todo items',
    async () => {
      await todoPage.deleteOddTodoItems(TOTAL_TODOS);
    },
    { deletedCount: Math.ceil(TOTAL_TODOS / 2) },
  );

  await parentStep(
    `Verify ${EXPECTED_REMAINING_TODOS} even-numbered todo items remain`,
    async () => {
      await todoPage.verifyRemainingTodoCount(EXPECTED_REMAINING_TODOS);
      await todoPage.captureFinalScreenshot('Passed - Remaining Even Todo Items');
    },
    { expectedRemaining: EXPECTED_REMAINING_TODOS },
  );
});
