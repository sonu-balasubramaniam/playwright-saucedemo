import { test, expect } from '@playwright/test';

test.beforeEach (async ({page})=>
{
   await page.goto("https://www.saucedemo.com/");
   await page.getByPlaceholder('Username').fill("standard_user");
   await page.getByPlaceholder('Password').fill("secret_sauce");
   await page.getByRole('button', {name: 'Login'}).click();
   await expect(page).toHaveURL(/inventory/);
   await expect(page.getByText('Products')).toBeVisible();
});

test ("Add to cart", async({page})=>
{
    await page.getByText('Sauce Labs Backpack').click();
    await expect(page.getByRole('button', { name: 'Back to products' })).toBeVisible();
    await page.getByRole('button',{name: 'Add to cart'}).click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

});

test ("Remove product from cart", async({page})=>
{
    await page.getByText('Sauce Labs Backpack').click();
    await expect(page.getByRole('button', { name: 'Back to products' })).toBeVisible();
    await page.getByRole('button',{name: 'Add to cart'}).click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await page.locator('.shopping_cart_badge').click();
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    await page.getByRole('button',{name: 'Remove'}).click();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();

});
