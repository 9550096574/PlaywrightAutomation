import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');
  await page.getByText('/ /').click();
  await page.getByRole('button', { name: 'April 2026' }).click();
  await page.getByRole('button', { name: 'April 2026' }).click();
  await page.getByRole('button', { name: 'April 2026' }).click();
  await page.getByRole('button', { name: '2026', exact: true }).click();
  await page.getByRole('button', { name: '2030', exact: true }).click();
  await page.getByRole('button', { name: 'February' }).click();
  await page.getByRole('button', { name: 'February 7,' }).click();
  await expect(page.getByText('/ 0 /')).toBeVisible();
  await expect(page.locator('#root')).toContainText('02/07/2030');
});