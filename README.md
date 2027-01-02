# Demo chuong 5 — Playwright TypeScript & Allure Report

Project thực hành **Playwright TypeScript** đã tích hợp **Page Object Model (POM)**, **Allure Report** và **GitHub Actions CI/CD**.

## 📂 Cấu trúc thư mục

```text
Demo chuong 5/
├── .github/workflows/
│   └── playwright.yml          # Pipeline chạy test, tạo Allure Report & deploy GitHub Pages
├── scripts/
│   └── allure-cli.mjs          # Launcher đa nền tảng cho Allure CLI (tránh lỗi đường dẫn Unicode trên Windows)
├── src/
│   ├── pages/                  # Page Object classes (Base, MaterialHome, Register, Product, Todo, PersonalNotes)
│   └── utils/
│       └── allure-helper.ts    # Helper log step cha/con tiếng Anh, gắn inline locator & param, chụp screenshot
├── tests/
│   ├── Lession-5(BT)/          # 4 bài tập chính (Register, Product, Todo, Personal Notes)
│   ├── lecture/                # Các bài thực hành trên lớp (02-navigate, BT-fill-input, Lession_8/test_describe)
│   ├── 02-navigate.spec.ts
│   ├── 03-baitap-navigate.spec.ts
│   ├── Bai1.spec.ts
│   └── example.spec.ts
├── playwright.config.ts        # Cấu hình Playwright + HTML & Allure reporter + screenshot + video
└── package.json                # Dependencies & npm scripts
```

## ✅ Yêu cầu môi trường

- **Node.js** 18+ (khuyến nghị LTS; trên máy hiện dùng Node 22)
- **Java JDK/JRE** 8+ (bắt buộc cho `allure-commandline`; CI dùng Temurin 17)

## 🚀 Cài đặt

```bash
npm ci
npx playwright install
```

## 🧪 Các lệnh chạy test & Allure Report

| Lệnh | Mô tả |
|------|-------|
| `npm test` | Chạy toàn bộ test suite trên 3 trình duyệt (`chromium`, `firefox`, `webkit`) |
| `npm run test:chromium` | Chạy toàn bộ 36 test cases trên Chromium |
| `npm run test:exercises` | Chạy 6 test cases chính (`Lession-5` và `example.spec.ts`) trên Chromium |
| `npm run test:headed` | Chạy test có hiển thị trình duyệt |
| `npm run test:report` | Mở Playwright HTML Report |
| `npm run allure:clean` | Xóa `allure-results/`, `allure-report/` và `allure-report-single/` |
| `npm run allure:generate` | Tạo Allure Report tĩnh vào `allure-report/` |
| `npm run allure:generate:single` | Tạo Allure Report dạng **1 file HTML duy nhất** (`allure-report-single/index.html`) |
| `npm run allure:open` | Mở Allure Report đã generate |
| `npm run allure:serve` | Tạo & mở trực tiếp từ `allure-results/` |
| `npm run test:allure` | `allure:clean` → `test:exercises` → `allure:generate` |

## 📊 Tính năng Allure Report đã tích hợp

- **Lọc sạch bước dư thừa:** cấu hình `detail: false`, `reportMatchers: false`, `reportAnnotations: false` trong `playwright.config.ts`.
- **Cấu trúc step cha → step con tiếng Anh rõ ràng** thông qua `parentStep()` và `detailStep()` trong [`src/utils/allure-helper.ts`](src/utils/allure-helper.ts).
- **Gắn trực tiếp locator & giá trị tham số** ngay trên tên step (`[locator: ... | value: ...]`) và lưu đầy đủ trong mục **Parameters** của Allure.
- **Screenshot tự động:**
  - Khi **fail**: Playwright tự đính kèm ảnh chụp lỗi (`screenshot: 'only-on-failure'`).
  - Khi **passed**: đính kèm ảnh toàn trang (`image/png`) vào **bước cuối cùng** của Test Body qua `attachPassedScreenshot()`.
- **Video execution:** quay và đính kèm `video/webm` cho mọi test case (`video: 'on'`).
- **Thông tin môi trường:** hiển thị `framework`, `platform`, `node_version`, `environment`.
- **Tương thích Windows Unicode path:** `scripts/allure-cli.mjs` gọi Java với classpath tương đối nên không bị lỗi khi thư mục dự án có dấu tiếng Việt.

## ⚙️ GitHub Actions & Xem Report Trực Tiếp

Workflow nằm tại [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml):

1. Cài Node.js LTS, Java Temurin 17, dependencies (`allure-playwright`, `allure-commandline`) và Playwright browsers.
2. Hỗ trợ `workflow_dispatch` chọn mục tiêu chạy (`chromium`, `exercises`, `all`).
3. Tạo cả 2 bản Allure Report ngay cả khi có test fail (`if: ${{ !cancelled() }}`):
   - **GitHub Pages (xem trực tiếp online):** deploy `allure-report/` qua `actions/upload-pages-artifact@v3` + `actions/deploy-pages@v4` và gắn URL trực tiếp vào **Job Summary**.
   - **Single-file HTML artifact:** tải `allure-report-single/index.html` và double-click mở thẳng trên trình duyệt (không cần server).
4. Upload đầy đủ artifacts (`playwright-report`, `allure-results`, `allure-report`, `allure-report-single`), lưu trữ 30 ngày.

### Lưu ý khi bật trên GitHub
- Vào **Settings → Pages → Build and deployment → Source** và chọn **GitHub Actions**.
- Nếu đẩy **`Demo chuong 5` thành repo riêng**, workflow chạy ngay. Nếu đẩy chung trong repo cha `antigravity-testing-kit`, GitHub Actions chỉ nhận file workflow đặt tại `<git-root>/.github/workflows/` (cần cấu hình `working-directory: "Demo chuong 5"`).

## 📝 Lưu ý kết quả test hiện tại

Khi chạy `npm run test:chromium`: **33/36 passed, 3 failed**. Cả 3 test failed đều nằm trong `tests/Bai1.spec.ts` tại kiểm tra `locator('h1')` vì trang thật `https://example.com` hiện tại không còn thẻ `<h1>` (chỉ còn các đoạn `<p>` và link `Learn more`).
