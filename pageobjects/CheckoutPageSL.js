import { expect } from '@playwright/test';

export class CheckoutPageSL {
    constructor(page) {
        this.page = page;
        this.backToProducts = page.getByRole('button', { name: 'Back to products' });
        this.addToCartButton = page.getByRole('button',{name: 'Add to cart'});
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
        this.pageTitle = page.locator('.title');
        this.firstName = page.getByPlaceholder('First Name');
        this.lastName = page.getByPlaceholder('Last Name');
        this.postalCode = page.getByPlaceholder('Zip/Postal Code');
        this.continueButton = page.getByRole('button', { name: 'Continue' });
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartItemName = page.locator('.cart_item .inventory_item_name');
        this.finishButton = page.getByRole('button',{name: 'Finish'});
        this.completeHeader = page.locator('.complete-header');
    }
    async openProduct(name) {
        await this.page.getByText(name).click();
        await expect(this.backToProducts).toBeVisible();
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async openCart() {
    await this.cartBadge.click();
    }

    async verifyCartItem(name) {
    await expect(this.cartItemName).toHaveText(name);
    }

    async checkout() {
        await this.checkoutButton.click();
    }

    async checkoutPage() {
        await expect(this.pageTitle).toHaveText('Checkout: Your Information');
    }

    async userDetails(firstName, lastName, zip) {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(zip);
        await this.continueButton.click();
    }

    async overView(name) {
        await expect(this.pageTitle).toHaveText('Checkout: Overview');
        await expect(this.cartItemName).toHaveText(name);
    }
    
    async finish() {
        await this.finishButton.click();
    }

    async verifyOrder() {
        await expect(this.completeHeader).toHaveText('Thank you for your order!');
    }
}    
