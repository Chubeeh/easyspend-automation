import { test, expect } from '@playwright/test';

//login
test.beforeEach(async ({ page }) => {
  await page.goto('https://demo.easyspend.cc/auth/signin', {
    waitUntil: 'networkidle',
    timeout: 60000
  });

  await page.locator('input[type="email"]').fill('test@example.com');
  await page.locator('input[type="password"]').fill('password123');

  await page.click('text=Continue to Dashboard');

  await page.waitForURL('**/dashboard', { timeout: 60000 });
});

//checking naira and dollar wallet visibility
test('Naira & Dollar Wallet Visibility', async ({ page }) => {
  await expect(page.getByText('NAIRA WALLET CARD')).toBeVisible();
  await expect(page.getByText('DOLLAR WALLET CARD')).toBeVisible();
});

//conversion from naira to dollar with insufficient funds
test('NGN insufficient balance', async ({ page }) => {
  await page.getByRole('button', { name: 'Convert' }).click();

  await page.getByRole('textbox').fill('1000');
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByText(/Insufficient/i)).toBeVisible();
});

//conversion from dollar to naira with insufficient funds
test('USD insufficient balance', async ({ page }) => {
  await page.getByRole('button', { name: 'Convert' }).click();

  await page.getByText('USD').click();

  await page.getByRole('textbox').fill('5');
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByText(/Insufficient/i)).toBeVisible();
});