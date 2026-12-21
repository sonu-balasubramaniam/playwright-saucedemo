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

test ("Sort Products", async({page})=>
{
   await page.locator('.product_sort_container').selectOption("lohi");
   const priceText = await page.locator('.inventory_item_price').allTextContents();
   const prices = priceText.map(text => Number(text.replace('$','')));
   const sortedPrice = [...prices].sort((a,b)=>a-b);
   expect(prices).toEqual(sortedPrice);

});