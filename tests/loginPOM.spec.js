import { test, expect } from '@playwright/test';
import { LoginPageSL } from '../pageobjects/LoginPageSL';

test ("Valid Login", async({page})=>
{
    const loginPageRole = new LoginPageSL(page);
    await loginPageRole.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText('Products')).toBeVisible();
});

test ("Invalid Login", async({page})=>
{
    const loginPageRole = new LoginPageSL(page);
    await loginPageRole.login('standard_user', 'secret_santa');
    await expect(page.getByText('Username and password do not match')).toBeVisible();
});

test ("Empty Fields", async({page})=>
{
    const loginPageRole = new LoginPageSL(page);
    await loginPageRole.login('', '');
    await expect(page.getByText('Username is required')).toBeVisible();
});

test ("Locked Out User", async({page})=>
{
    const loginPageRole = new LoginPageSL(page);
    await loginPageRole.login('locked_out_user', 'secret_sauce');
    await expect(page.getByText('Sorry, this user has been locked out')).toBeVisible();
});

