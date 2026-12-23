import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageobjects/LoginPage';
import { SortPage } from '../pageobjects/SortPage';

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
});

test('Sort products by price low to high', async ({ page }) => {
    const sortPage = new SortPage(page);
    await sortPage.sortBy('lohi');

    const prices = await sortPage.getPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(sortedPrices);
});