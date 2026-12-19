import { expect } from '@playwright/test';

export class CartPage {
    constructor(page) {
        this.page = page;
        this.productName = page.locator('.inventory_item_name');
        this.backToProducts = page.locator('#back-to-products');
        this.addToCartButton = page.locator('#add-to-cart');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartItemName = page.locator('.cart_item .inventory_item_name');
        this.removeBackpackButton = page.locator('#remove-sauce-labs-backpack');
    }

    async openProduct(name) {
        await this.productName.filter({ hasText: name }).click();
        await expect(this.backToProducts).toHaveText('Back to products');
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async verifyCartCount(count) {
        await expect(this.cartBadge).toHaveText(count);
    }

     async openCart() {
        await this.cartBadge.click();
    }

    async verifyCartItem(name) {
        await expect(this.cartItemName).toHaveText(name);
    }

    async removeBackpack() {
        await this.removeBackpackButton.click();
    }

    async verifyCartEmpty() {
        await expect(this.cartBadge).toBeHidden();
    }
}
