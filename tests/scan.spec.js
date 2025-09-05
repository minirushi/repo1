const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');
const AdmZip = require('adm-zip');

const FIXTURES_DIR = path.join(__dirname, 'fixtures');
const VULNERABLE_FILE = path.join(FIXTURES_DIR, 'vulnerable-code.js');
const ZIP_PATH = path.join(FIXTURES_DIR, 'vulnerable-code.zip');

// Before running the tests, create a zip file for uploading
test.beforeAll(() => {
  if (!fs.existsSync(FIXTURES_DIR)) {
    fs.mkdirSync(FIXTURES_DIR, { recursive: true });
  }
  const zip = new AdmZip();
  zip.addLocalFile(VULNERABLE_FILE, '', 'vulnerable-code.js');
  zip.writeZip(ZIP_PATH);
});

// After tests, clean up the created zip file
test.afterAll(() => {
  if (fs.existsSync(ZIP_PATH)) {
    fs.unlinkSync(ZIP_PATH);
  }
});

test('should upload a ZIP file and display scan results', async ({ page }) => {
  // 1. Navigate to the home page
  await page.goto('/');

  // 2. Upload the zip file
  const fileChooserPromise = page.waitForEvent('filechooser');
  await page.locator('#file-upload').click();
  const fileChooser = await fileChooserPromise;
  await fileChooser.setFiles(ZIP_PATH);

  // 3. Click the scan button
  await page.getByRole('button', { name: 'Scan Now' }).click();

  // 4. Wait for navigation to the results page and for the table to appear
  await page.waitForURL('/results**');
  await expect(page.locator('table')).toBeVisible();

  // 5. Assert that the correct issues are displayed
  // Check for the 'eval' issue
  const evalRow = page.locator('tr', { hasText: 'Use of eval' });
  await expect(evalRow).toBeVisible();
  await expect(evalRow.locator('td', { hasText: 'High' })).toBeVisible();
  await expect(evalRow.locator('td', { hasText: 'vulnerable-code.js' })).toBeVisible();
  await expect(evalRow.locator('td', { hasText: '6' })).toBeVisible(); // Corrected Line number

  // Check for the 'hardcoded secret' issue
  const secretRow = page.locator('tr', { hasText: 'Never hardcode credentials' });
  await expect(secretRow).toBeVisible();
  await expect(secretRow.locator('td', { hasText: 'Critical' })).toBeVisible();
  await expect(secretRow.locator('td', { hasText: 'vulnerable-code.js' })).toBeVisible();
  await expect(secretRow.locator('td', { hasText: '12' })).toBeVisible(); // Corrected Line number

  // Check for the 'http' issue
  const httpRow = page.locator('tr', { hasText: 'Use HTTPS instead of HTTP' });
  await expect(httpRow).toBeVisible();
  await expect(httpRow.locator('td', { hasText: 'Low' })).toBeVisible();
  await expect(httpRow.locator('td', { hasText: 'vulnerable-code.js' })).toBeVisible();
  await expect(httpRow.locator('td', { hasText: '17' })).toBeVisible(); // Corrected Line number
});
