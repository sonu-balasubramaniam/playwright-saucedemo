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

test ("Complete Checkout", async({page})=>
{
    // 1. Add Sauce Labs Backpack to the cart
    await page.getByText('Sauce Labs Backpack').click();
    await expect(page.getByRole('button', { name: 'Back to products' })).toBeVisible();
    await page.getByRole('button',{name: 'Add to cart'}).click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // 2. Open the cart and check the Backpack is there
    await page.locator('.shopping_cart_badge').click();
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

    // 3. Click Checkout
    await page.getByRole('button', { name: 'Checkout' }).click();
    await expect(page.getByText('Your Information')).toBeVisible();

    // 4. Fill First Name, Last Name and Zip/Postal Code
    await page.getByPlaceholder('First Name').fill("Sonu");
    await page.getByPlaceholder('Last Name').fill("B");
    await page.getByPlaceholder('Zip/Postal Code').fill("641301");

    // 5. Click Continue
    await page.getByRole('button', { name: 'Continue' }).click();

    // 6. Check the Backpack appears in the overview
    await expect(page.getByText('Checkout: Overview')).toBeVisible();
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

    // 7. Click Finish
    await page.getByRole('button',{name: 'Finish'}).click();
    
    // 8. Check the order confirmation message
    await expect(page.getByText('Thank you for your order!')).toBeVisible();

});



