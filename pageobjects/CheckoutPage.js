import { expect } from '@playwright/test';

export class CheckoutPage {
    constructor(page) {
        this.page = page;
        this.productName = page.locator('.inventory_item_name');
        this.backToProducts = page.locator('#back-to-products');
        this.addToCartButton = page.locator('#add-to-cart');
        this.checkoutButton = page.locator('#checkout');
        this.pageTitle = page.locator('.title');
        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.postalCode = page.locator('#postal-code');
        this.continueButton = page.locator('#continue');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartItemName = page.locator('.cart_item .inventory_item_name');
        this.finishButton = page.locator('#finish');
        this.completeHeader = page.locator('.complete-header');
    }
    async openProduct(name) {
        await this.productName.filter({ hasText: name }).click();
        await expect(this.backToProducts).toHaveText('Back to products');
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
