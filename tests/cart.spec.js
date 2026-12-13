import { test, expect } from '@playwright/test';

test.beforeEach (async ({page})=>
{
   await page.goto("https://www.saucedemo.com/");
});

test ("Add to cart", async({page})=>
{
    await page.getByPlaceholder('Username').fill("standard_user");
    await page.getByPlaceholder('Password').fill("secret_sauce");
    await page.getByRole('button', {name: 'Login'}).click();
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText('Products')).toBeVisible();
    await page.getByText('Sauce Labs Backpack').click();
    await expect(page.getByRole('button', { name: 'Back to products' })).toBeVisible();
    await page.getByRole('button',{name: 'Add to cart'}).click();
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');


});