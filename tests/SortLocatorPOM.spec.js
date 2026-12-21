const { test, expect } = require('@playwright/test');
const { SortPage } = require('../pageobjects/SortPage');

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page).toHaveURL(/inventory\.html/);
});

test('Sort products by price low to high', async ({ page }) => {
    const sortPage = new SortPage(page);
    await sortPage.sortBy('lohi');

    const prices = await sortPage.getPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sortedPrices);
});