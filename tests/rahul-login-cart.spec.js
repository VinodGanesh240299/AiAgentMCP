const { test, expect } = require('@playwright/test');

test('sign in, add iPhone X to cart, and verify checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await expect(page).toHaveTitle(/LoginPage Practise/);

  await page.locator('#username').fill('rahulshettyacademy');
  await page.locator('#password').fill('Learning@830$3mK2');
  await page.locator('input[value="user"]').check({ force: true });

  const modalOkay = page.getByRole('button', { name: /okay/i }).first();
  if (await modalOkay.isVisible().catch(() => false)) {
    await modalOkay.click({ force: true });
  }

  await page.evaluate(() => {
    document.querySelector('#terms').checked = true;
    document.querySelector('#signInBtn').click();
  });

  await page.waitForURL(/shop/, { timeout: 60000 });
  await expect(page).toHaveURL(/shop/);

  const iphoneCard = page.locator('.card').filter({ hasText: /iPhone X/i }).first();
  await expect(iphoneCard).toBeVisible();

  await iphoneCard.getByRole('button', { name: /add/i }).click({ force: true });

  const checkoutLink = page.getByText(/checkout/i).first();
  await expect(checkoutLink).toBeVisible();
  await checkoutLink.click();

  await expect(page.locator('body')).toContainText(/iPhone X/i);
  await expect(page.locator('body')).toContainText(/checkout/i);
});
