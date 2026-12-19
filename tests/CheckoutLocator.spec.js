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

test ("Complete Checkout", async({page})=>
{
    // 1. Add Sauce Labs Backpack to the cart
    await page.locator('.inventory_item_name',{hasText:'Sauce Labs Backpack'}).click();
    await expect(page.locator('#back-to-products')).toHaveText('Back to products');
    await page.locator('#add-to-cart').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // 2. Open the cart and check the Backpack is there
    await page.locator('.shopping_cart_badge').click();
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
    
    // 3. Click Checkout
    await page.locator('#checkout').click();
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information');

    // 4. Fill First Name, Last Name and Zip/Postal Code
    await page.locator('#first-name').fill("Sonu");
    await page.locator('#last-name').fill("B");
    await page.locator('#postal-code').fill("641301");

    // 5. Click Continue
    await page.locator('#continue').click();

    // 6. Check the Backpack appears in the overview
    await expect(page.locator('.title')).toHaveText('Checkout: Overview');
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');

    // 7. Click Finish
    await page.locator('#finish').click();

    // 8. Check the order confirmation message
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

});



