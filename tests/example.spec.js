const { test, expect } = require('@playwright/test');

test('Acessar site e tirar print', async ({ page }) => {
  await page.goto('https://www.google.com');

  // Tirar print da página inteira
  await page.screenshot({
    path: 'evidencias/google.png',
    fullPage: true
  });

  await expect(page).toHaveTitle(/Google/);
});