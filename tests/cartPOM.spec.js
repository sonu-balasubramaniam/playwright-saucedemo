import { test, expect } from '@playwright/test';
import {LoginPageSL} from '../pageobjects/LoginPageSL';
import { CartPageSL } from '../pageobjects/CartPageSL';

test.beforeEach (async ({page})=>
{
   const loginPage = new LoginPageSL(page);
   await loginPage.login('standard_user', 'secret_sauce');
   await expect(page).toHaveURL(/inventory/);
   await expect(page.getByText('Products')).toBeVisible();
});

test ("Add to cart", async({page})=>
{
    const cartPage = new CartPageSL(page);
    await cartPage.openProduct('Sauce Labs Backpack');
    await cartPage.addToCart();
    await cartPage.verifyCartCount('1');
});

test ("Remove product from cart", async({page})=>
{
    const cartPage = new CartPageSL(page);
    await cartPage.openProduct('Sauce Labs Backpack');
    await cartPage.addToCart();
    await cartPage.verifyCartCount('1');
    await cartPage.openCart();
    await cartPage.verifyCartItem('Sauce Labs Backpack');
    await cartPage.removeBackpack();
    await cartPage.verifyCartEmpty();
});
