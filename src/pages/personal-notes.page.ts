import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import {
  detailStep,
  expectElementVisible,
  fillField,
  formatLocator,
} from '../utils/allure-helper.js';

export interface PersonalNote {
  title: string;
  content: string;
}

export class PersonalNotesPage extends BasePage {
  readonly noteTitleInput: Locator;
  readonly noteContentTextarea: Locator;
  readonly addNoteButton: Locator;
  readonly searchInput: Locator;
  readonly notesListItems: Locator;

  constructor(page: Page) {
    super(page);
    this.noteTitleInput = page.locator('//input[@id="note-title"]');
    this.noteContentTextarea = page.locator('//textarea[@id="note-content"]');
    this.addNoteButton = page.locator('//button[@id="add-note"]');
    this.searchInput = page.locator('//input[@id="search"]');
    this.notesListItems = page.locator('//ul[@id="notes-list"]/li');
  }

  async addNotes(notes: PersonalNote[]): Promise<void> {
    const titleLoc = formatLocator(this.noteTitleInput);
    const contentLoc = formatLocator(this.noteContentTextarea);
    const addBtnLoc = formatLocator(this.addNoteButton);

    for (let i = 0; i < notes.length; i++) {
      const note = notes[i];
      await detailStep(
        `Add note ${i + 1}/${notes.length}`,
        async () => {
          await detailStep(
            'Enter note title',
            async () => {
              await this.noteTitleInput.fill(note.title);
            },
            { locator: titleLoc, value: note.title },
          );
          await detailStep(
            'Enter note content',
            async () => {
              await this.noteContentTextarea.fill(note.content);
            },
            { locator: contentLoc, value: note.content },
          );
          await detailStep(
            'Click the Add Note button',
            async () => {
              await this.addNoteButton.click();
            },
            { locator: addBtnLoc },
          );
        },
        { index: i + 1, title: note.title },
      );
    }
  }

  async searchByKeyword(keyword: string): Promise<void> {
    await fillField(this.searchInput, keyword, 'Search notes input');
  }

  async verifySearchResultsVisible(): Promise<void> {
    await expectElementVisible(this.notesListItems.first(), 'Filtered note result');
  }
}
