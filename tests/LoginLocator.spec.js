import { test, expect } from '@playwright/test';

test.beforeEach (async ({page})=>
{
   await page.goto("https://www.saucedemo.com/");
});

test("Valid Login", async({page})=>
{
    await page.locator('#user-name').fill("standard_user");
    await page.locator('#password').fill("secret_sauce");
    await page.locator('#login-button').click();
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
});

test("Invalid Login", async({page})=>
{
    await page.locator('#user-name').fill("standard_user");
    await page.locator('#password').fill("secret_santa");
    await page.locator('#login-button').click();
    await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match');
});

test("Empty Fields", async({page})=>
{
    await page.locator('#login-button').click();
    await expect(page.locator('[data-test="error"]')).toContainText('Username is required');
});

test("Locked Out User", async({page})=>
{
    await page.locator('#user-name').fill("locked_out_user");
    await page.locator('#password').fill("secret_sauce");
    await page.locator('#login-button').click();
    await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out');
});


