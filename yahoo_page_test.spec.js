import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.yahoo.com/');
  await expect(page.getByLabel('Search', { exact: true })).toBeVisible();
  await page.getByPlaceholder('Search the web').click();
  await page.getByPlaceholder('Search the web').click();
  await page.getByPlaceholder('Search the web').fill('BDD framework');
  const page1Promise = page.waitForEvent('popup');
  await page.getByLabel('Search', { exact: true }).click();
  const page1 = await page1Promise;
  await expect(page.locator('#login-container')).toContainText('Sign in');
  await page.getByRole('link', { name: 'Sign in' }).click();
  await expect(page.getByText('Sign in', { exact: true })).toBeVisible();
  await page.getByPlaceholder(' ').click();
  await page.getByPlaceholder(' ').fill('abc');
  await expect(page.locator('#login-signin')).toContainText('Next');
  await page.getByRole('button', { name: 'Next' }).click();
});