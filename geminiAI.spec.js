import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://www.google.com/');
    await expect(page.getByLabel('Search', { exact: true })).toBeVisible();
    await page.getByLabel('Search', { exact: true }).click();
    await page.getByLabel('Search', { exact: true }).fill('gemini ai');
    await page.goto('https://www.google.com/search?q=gemini+ai&sca_esv=b3b81d1d30ec7baa&source=hp&ei=7XzaZpG2L7uIptQP3vGTsQ0&iflsig=AL9hbdgAAAAAZtqK_bUHUCuC0YaXbrOvrsDUakPCKP7-&ved=0ahUKEwjR4Izmta2IAxU7hIkEHd74JNYQ4dUDCBA&uact=5&oq=gemini+ai&gs_lp=Egdnd3Mtd2l6IglnZW1pbmkgYWkyCxAAGIAEGLEDGIMBMggQABiABBixAzILEAAYgAQYsQMYgwEyCxAAGIAEGLEDGIMBMgsQABiABBixAxiDATILEAAYgAQYsQMYgwEyCxAAGIAEGLEDGIMBMgsQABiABBixAxiDATILEAAYgAQYsQMYgwEyBRAAGIAESIFgUIIWWIE1cAF4AJABAJgBTKABwASqAQE5uAEDyAEA-AEBmAIKoAKuBagCCsICEBAAGAMY5QIY6gIYjAMYjwHCAhAQLhgDGOUCGOoCGIwDGI8BwgIREC4YgAQYsQMY0QMYgwEYxwHCAg4QABiABBixAxiDARiKBcICBBAAGAPCAg4QLhiABBixAxiDARiKBcICDhAuGIAEGLEDGIMBGNQCwgILEC4YgAQYsQMYgwHCAgUQLhiABMICCBAuGIAEGLEDwgIOEAAYgAQYsQMYgwEYyQPCAgsQABiABBiSAxiKBZgDGJIHAjEwoAeaQA&sclient=gws-wiz');
    await expect(page.locator('#rso')).toContainText('‎Gemini - chat to supercharge your ideas');
    await page.getByRole('link', { name: '‎Gemini - chat to supercharge' }).click();
    await expect(page.locator('[data-test-id="action-button"]')).toBeVisible();
    await page.locator('[data-test-id="bard-content"]').click();
    await page.locator('[data-test-id="action-button"]').click();
    await page.getByLabel('Email or phone').fill('abc');
    await page.getByLabel('Email or phone').press('Enter');
    await expect(page.locator('#identifierNext')).toContainText('Next');
    await expect(page.locator('section')).toContainText('Couldn’t find your Google Account');
  });