import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import {
  detailStep,
  expectElementCount,
  formatLocator,
} from '../utils/allure-helper.js';

export class TodoPage extends BasePage {
  readonly newTaskInput: Locator;
  readonly addTaskButton: Locator;
  readonly todoListItems: Locator;

  constructor(page: Page) {
    super(page);
    this.newTaskInput = page.locator('//input[@id="new-task"]');
    this.addTaskButton = page.locator('//button[@id="add-task"]');
    this.todoListItems = page.locator('//ul[@id="task-list"]/li');
  }

  getDeleteButton(index: number): Locator {
    return this.page.locator(`//button[@id="todo-${index}-delete"]`);
  }

  async addTodoItems(totalCount: number, prefix = 'Todo'): Promise<void> {
    const inputLoc = formatLocator(this.newTaskInput);
    const buttonLoc = formatLocator(this.addTaskButton);
    const batchSize = 25;

    for (let start = 1; start <= totalCount; start += batchSize) {
      const end = Math.min(start + batchSize - 1, totalCount);
      await detailStep(
        `Add todo items "${prefix} ${start}" to "${prefix} ${end}"`,
        async () => {
          for (let i = start; i <= end; i++) {
            await this.newTaskInput.fill(`${prefix} ${i}`);
            await this.addTaskButton.click();
          }
        },
        {
          range: `${start}-${end}`,
          batchCount: end - start + 1,
          inputLocator: inputLoc,
          addButtonLocator: buttonLoc,
        },
      );
    }
  }

  async deleteOddTodoItems(totalCount: number): Promise<void> {
    const deleteLocPattern = '//button[@id="todo-<i>-delete"]';
    const batchSize = 50;

    await detailStep(
      'Accept delete confirmation popups automatically',
      async () => {
        this.page.on('dialog', async (dialog) => {
          await dialog.accept();
        });
      },
      { dialogAction: 'accept' },
    );

    for (let start = 1; start <= totalCount; start += batchSize) {
      const end = Math.min(start + batchSize - 1, totalCount);

      await detailStep(
        `Delete odd todo items (${start}–${end})`,
        async () => {
          for (let i = start; i <= end; i++) {
            if (i % 2 !== 0) {
              await this.getDeleteButton(i).click();
            }
          }
        },
        {
          range: `${start}-${end}`,
          deleteButtonLocatorPattern: deleteLocPattern,
          deletedInBatch: Math.ceil((end - start + 1) / 2),
        },
      );
    }
  }

  async verifyRemainingTodoCount(expectedCount: number): Promise<void> {
    await expectElementCount(
      this.todoListItems,
      expectedCount,
      'remaining even todo items',
    );
  }
}
