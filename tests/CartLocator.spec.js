import { test, expect } from '@playwright/test';

test.beforeEach (async ({page})=>
{
    await page.goto("https://www.saucedemo.com/");
    await page.locator('#user-name').fill("standard_user");
    await page.locator('#password').fill("secret_sauce");
    await page.locator('#login-button').click();
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
});

test ("Add to cart", async({page})=>
{
    await page.locator('.inventory_item_name',{hasText:'Sauce Labs Backpack'}).click();
    await expect(page.locator('#back-to-products')).toHaveText('Back to products');
    await page.locator('#add-to-cart').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

});

test ("Remove product from cart", async({page})=>
{
    await page.locator('.inventory_item_name',{hasText:'Sauce Labs Backpack'}).click();
    await expect(page.locator('#back-to-products')).toHaveText('Back to products');
    await page.locator('#add-to-cart').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await page.locator('.shopping_cart_badge').click();
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack')
    await page.locator('#remove-sauce-labs-backpack').click();
    await expect(page.locator('.shopping_cart_badge')).toBeHidden();

});
