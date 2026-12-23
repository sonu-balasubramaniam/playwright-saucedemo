import { test, expect } from '@playwright/test';
import { LoginPageSL } from '../pageobjects/LoginPageSL';
import { SortPageSL } from '../pageobjects/SortPageSL';

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPageSL(page);
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
});

test('Sort products by price low to high', async ({ page }) => {
    const sortPage = new SortPageSL(page);
    await sortPage.sortBy('lohi');

    const prices = await sortPage.getPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sortedPrices);
});