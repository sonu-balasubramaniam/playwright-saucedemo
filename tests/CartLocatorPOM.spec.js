import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageobjects/LoginPage';
import { CartPage } from '../pageobjects/CartPage';

test.beforeEach (async ({page})=>
{
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
});

test ("Add to cart", async({page})=>
{
    const cartPage = new CartPage(page);
    await cartPage.openProduct('Sauce Labs Backpack');
    await cartPage.addToCart();
    await cartPage.verifyCartCount('1');
});

test ("Remove product from cart", async({page})=>
{
    const cartPage = new CartPage(page);
    await cartPage.openProduct('Sauce Labs Backpack');
    await cartPage.addToCart();
    await cartPage.verifyCartCount('1');
    await cartPage.openCart();
    await cartPage.verifyCartItem('Sauce Labs Backpack');
    await cartPage.removeBackpack();
    await cartPage.verifyCartEmpty();
});
