import { test } from '@playwright/test';
import { MaterialHomePage } from '../../src/pages/material-home.page.js';
import {
  PersonalNotesPage,
  type PersonalNote,
} from '../../src/pages/personal-notes.page.js';
import { parentStep } from '../../src/utils/allure-helper.js';

const sampleNotes: PersonalNote[] = [
  {
    title: 'Huawei tham vọng xuất xưởng chip AI tăng gấp 10 lần',
    content: 'Huawei tham vọng xuất xưởng chip AI tăng gấp 10 lần',
  },
  {
    title: 'Những công đoạn Việt Nam có thể tham gia sản xuất UAV',
    content:
      'Việt Nam có cơ hội tham gia nhiều công đoạn trong chuỗi sản xuất UAV, từ bộ điều khiển bay, động cơ đến phần mềm, dịch vụ, theo các chuyên gia.',
  },
  {
    title: 'Startup có thể kết nối với nhà đầu tư qua nền tảng dữ liệu chung',
    content:
      'Nền tảng dữ liệu về hệ sinh thái khởi nghiệp sáng tạo giúp startup tiếp cận chính sách thuận lợi hơn, kết nối ... ',
  },
  {
    title: 'Nghìn người dân trải nghiệm công nghệ tại triển lãm Techfest',
    content:
      'Hà Nội Hàng nghìn người dân và du khách tham quan, tương tác với các sản phẩm, giải pháp khoa học ... ',
  },
  { title: 'title 5', content: 'content5' },
  { title: 'title 6', content: 'content6' },
  { title: 'title 7', content: 'content7' },
  { title: 'title 8', content: 'content8' },
  { title: 'title 9', content: 'content9' },
  { title: 'title 10', content: 'content10' },
];

const SEARCH_KEYWORD = 'Việt';

test('Exercise 4: Add personal notes and search by keyword', async ({ page }) => {
  const homePage = new MaterialHomePage(page);
  const notesPage = new PersonalNotesPage(page);

  await parentStep('Navigate to Personal Notes page', async () => {
    await homePage.navigate();
    await homePage.openPersonalNotesPage();
  });

  await parentStep(
    `Add ${sampleNotes.length} personal notes`,
    async () => {
      await notesPage.addNotes(sampleNotes);
    },
    { noteCount: sampleNotes.length },
  );

  await parentStep(
    `Search personal notes by keyword "${SEARCH_KEYWORD}" and verify results`,
    async () => {
      await notesPage.searchByKeyword(SEARCH_KEYWORD);
      await notesPage.verifySearchResultsVisible();
      await notesPage.captureFinalScreenshot('Passed - Personal Notes Search Results');
    },
    { keyword: SEARCH_KEYWORD },
  );
});
