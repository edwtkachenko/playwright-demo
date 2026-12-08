import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly backpackRemoveButton: Locator;
    readonly cartItems: Locator;
    readonly itemName: Locator;

    constructor(page: Page) {
        this.page = page;
        this.backpackRemoveButton = page.locator('[data-test="remove-sauce-labs-backpack"]');
        this.cartItems = page.locator('[data-test="inventory-item"]');
        this.itemName = page.locator('[data-test="inventory-item-name"]');

}

async removeBackpackFromCart() {
await this.backpackRemoveButton.click();
}
}