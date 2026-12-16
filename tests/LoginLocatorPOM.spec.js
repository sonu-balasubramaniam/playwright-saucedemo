import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageobjects/LoginPage';

test.beforeEach (async ({page})=>
{
   await page.goto("https://www.saucedemo.com/");
});

test("Valid Login", async({page})=>
{
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
});

test("Invalid Login", async({page})=>
{
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_santa');
    await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match');
});

test("Empty Fields", async({page})=>
{
    const loginPage = new LoginPage(page);
    await loginPage.login('', '');
    await expect(page.locator('[data-test="error"]')).toContainText('Username is required');
});

test("Locked Out User", async({page})=>
{
    const loginPage = new LoginPage(page);
    await loginPage.login('locked_out_user', 'secret_sauce');
    await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out');
});


