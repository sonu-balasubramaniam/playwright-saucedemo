import { test, expect } from '@playwright/test';

test.beforeEach (async ({page})=>
{
   await page.goto("https://www.saucedemo.com/");
});

test ("Valid Login", async({page})=>
{
    await page.getByPlaceholder('Username').fill("standard_user");
    await page.getByPlaceholder('Password').fill("secret_sauce");
    await page.getByRole('button', {name: 'Login'}).click();
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText('Products')).toBeVisible();
});

test ("Invalid Login", async({page})=>
{
    await page.getByPlaceholder('Username').fill("standard_user");
    await page.getByPlaceholder('Password').fill("secret_santa");
    await page.getByRole('button', {name: 'Login'}).click();
    await expect(page.getByText('Username and password do not match')).toBeVisible();
});

test ("Empty Fields", async({page})=>
{
    await page.getByRole('button', {name: 'Login'}).click();
    await expect(page.getByText('Username is required')).toBeVisible();
});

test ("Locked Out User", async({page})=>
{
    await page.getByPlaceholder('Username').fill("locked_out_user");
    await page.getByPlaceholder('Password').fill("secret_sauce");
    await page.getByRole('button', {name: 'Login'}).click();
    await expect(page.getByText('Sorry, this user has been locked out')).toBeVisible();
});

