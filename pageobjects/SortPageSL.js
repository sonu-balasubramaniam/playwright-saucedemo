export class SortPageSL {
    constructor(page) {
        this.page = page;
        this.sortDropdown = page.getByRole('combobox');
        this.productPrices = page.locator('.inventory_item_price');
    }

    async sortBy(option) {
        await this.sortDropdown.selectOption(option);
    }

    async getPrices() {
        const priceText = await this.productPrices.allTextContents();
        return priceText.map(text => Number(text.replace('$', '')));
    }
}
