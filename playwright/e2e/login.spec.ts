import { test, expect } from '@playwright/test';

test.describe('Login', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    // await page.waitForLoadState('networkidle');
    // await page.getByTestId('login-btn').waitFor({ state: 'visible' });
  });

  test('redirects student to dashboard', async ({ page }) => {
    await page.getByTestId('email-input').fill('ada@academy.com');
    await page.getByTestId('password-input').fill('Student123!');
    await page.getByTestId('login-btn').click();
    await expect(page).toHaveURL(/student\/dashboard/);
  });
  test('redirects admin to dashboard', async ({ page }) => {
    await page.getByRole('button', { name: 'Admin' }).click();
    await page.getByTestId('email-input').fill('admin@academy.com');
    await page.getByTestId('password-input').fill('Admin1234!');
    await page.getByTestId('login-btn').click();
    await expect(page).toHaveURL(/admin\/dashboard/);
  });
});
