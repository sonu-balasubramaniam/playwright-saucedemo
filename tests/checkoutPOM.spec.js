import { test, expect } from '@playwright/test';
import {LoginPageSL} from '../pageobjects/LoginPageSL';
import {CartPageSL} from '../pageobjects/CartPageSL';
import { CheckoutPageSL } from '../pageobjects/CheckoutPageSL';

test.beforeEach (async ({page})=>
{
   const loginPage = new LoginPageSL(page);
   await loginPage.login('standard_user', 'secret_sauce');
   await expect(page).toHaveURL(/inventory/);
   await expect(page.locator('.title')).toHaveText('Products');
});

test ("Complete Checkout", async({page})=>
{
    // 1. Add Sauce Labs Backpack to the cart
    const cartPage = new CartPageSL(page);
    const checkoutPage = new CheckoutPageSL(page);
    await cartPage.openProduct('Sauce Labs Backpack');
    await checkoutPage.addToCart();
    await cartPage.verifyCartCount('1');

    // 2. Open the cart and check the Backpack is there
    await checkoutPage.openCart();
    await checkoutPage.verifyCartItem('Sauce Labs Backpack');
    
    // 3. Click Checkout
    await checkoutPage.checkout();
    await checkoutPage.checkoutPage();
    
    // 4. Fill First Name, Last Name and Zip/Postal Code
    // 5. Click Continue
    await checkoutPage.userDetails('Sonu','B','641301');
    
    // 6. Check the Backpack appears in the overview
    await checkoutPage.overView('Sauce Labs Backpack');
    
    // 7. Click Finish
    await checkoutPage.finish();
        
    // 8. Check the order confirmation message
    await checkoutPage.verifyOrder();
   
});



