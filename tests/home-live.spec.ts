import { test, expect } from '@playwright/test';

test('home page should be reachable', async ({ page }) => {
  const response = await page.goto('http://localhost:3000/home', {
    waitUntil: 'domcontentloaded',
    timeout: 30000,
  });

  expect(response).toBeTruthy();
  expect(response?.ok()).toBeTruthy();
  await expect(page).toHaveURL(/\/home/);
  await expect(page.locator('text=مرحباً بكم في الحميدي')).toBeVisible();
});
