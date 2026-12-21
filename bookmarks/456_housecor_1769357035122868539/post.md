# I typically configure @playwrightweb to run end-to-end (E2E) and mocked tests separately.

- **Tác giả:** Cory House (@housecor)
- **Thời gian:** 2024-03-17 20:36:04 (Asia/Saigon, UTC+7)
- **Bài gốc:** https://x.com/housecor/status/1769357035122868539
- **Loại:** thread (2 bài)

## Bài 1/2

I typically configure @playwrightweb to run end-to-end (E2E) and mocked tests separately.

Here’s how:
1. Put e2e and mocked tests in separate folders.

2. Create two separate npm scripts. First, `playwright:e2e` which starts the app and runs tests in the e2e folder. Second, `playwright:mocked` which runs the prod build (so tests run fast), runs tests in the mocked folder, and starts Mock Service Worker (@ApiMocking) to mock all our endpoints.

3. Configure Playwright’s webserver command to read an env var so Playwright can start the app with or without mocks. The env var is set in the npm scripts mentioned in step 2.

Result: E2E tests assure each page loads successfully and shows basic expected content like the header and page title. Mocked tests assure every feature works as expected against mock data. 🔥

Here's the relevant code:

![// package.json scripts
"start": "vite --port 3000 --open --strictPort",
"start-mocked": "cross-env VITE_ENABLE_MOCKS=TRUE npm run start",
"build": "tsc && vite build",
"build-and-serve-with-mocks": "cross-env VITE_ENABLE_MOCKS=TRUE npm run build && serve build -s",
"playwright:e2e": "playwright test e2e",
"playwright:mocked": "cross-env START_APP_COMMAND=build-and-serve-with-mocks playwright test mocked", 
"playwright:ci": "npm run playwright:mocked && npm run playwright:e2e",
  
// playwright.config.json
/* Run local dev server before starting the tests */
webServer: {
  command: "npm run " + (process.env.START_APP_COMMAND ?? "start"),
  port: 3000,
},](image_01.jpg)

## Bài 2/2

Problem: What if I want to configure Playwright to use different mock responses for a specific test?

Solution: playwright-msw

https://www.npmjs.com/package/playwright-msw
