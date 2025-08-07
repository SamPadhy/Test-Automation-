import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.coursera.org/');
 // await page.locator("xpath//*['/career-academy?trk_ref=globalnav']").click();
  
  await expect(page.getByTestId('header-right-nav').getByRole('list')).toContainText('Log In');
  await expect(page.getByPlaceholder('What do you want to learn?')).toBeVisible();
  await page.getByPlaceholder('What do you want to learn?').click();
  await page.getByPlaceholder('What do you want to learn?').fill('playwright');
  await page.getByRole('button', { name: 'Submit Search' }).getByRole('img').click();
  await expect(page.locator('#search-results-header-wrapper')).toContainText('Result for "playwright"');
});