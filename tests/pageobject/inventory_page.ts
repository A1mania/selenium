import { Layout } from './layout';
import { By, WebDriver } from "selenium-webdriver";


export class InventoryPage extends Layout {
    protected driver: WebDriver;

    private inventoryItemsLocator = '.inventory_item';
    private addToCartButtonsLocator = '.btn_inventory';
    private removeButtonsLocator = '.btn_inventory';
    private itemNamesLocator = '.inventory_item_name';
    private itemPricesLocator = '.inventory_item_price';
    private menuLocator = '.bm-menu';
    private menuWrapLocator = '.bm-menu-wrap'
    private firstItemLocator = '.inventory_list .inventory_item:first-child';
    private titleLocator = '.title';

     constructor(driver: WebDriver) {
        super(driver);
        this.driver = driver;
    }

    get title() {
        return this.driver.findElement(By.css(this.titleLocator));
    }

    get inventoryItems() {
        return this.driver.findElements(By.css(this.inventoryItemsLocator));
    }

    get addToCartButtons() {
        return this.driver.findElements(By.css(this.addToCartButtonsLocator));
    }

    get removeButtons() {
        return this.driver.findElements(By.css(this.removeButtonsLocator));
    }

    get itemNames() {
        return this.driver.findElement(By.css(this.itemNamesLocator));
    }

    get itemPrices() {
        return this.driver.findElement(By.css(this.itemPricesLocator));
    }

    get menu() {
        return this.driver.findElement(By.css(this.menuLocator));
    }

    get menuWrap() {
        return this.driver.findElement(By.css(this.menuWrapLocator));
    }

    get firstItem() {
        return this.driver.findElement(By.css(this.firstItemLocator));
    }

    async getInventoryItemCount(): Promise<number> {
        return (await this.inventoryItems).length;
    }

    async addToCartByIndex(index: number) {
        await (await this.addToCartButtons)[index].click();
    }

    async removeFromCartByIndex(index: number) {
        await (await this.removeButtons)[index].click();
    }

    async addToCartByName(itemName: string) {
        const items = await this.inventoryItems;
        for (const item of items) {
            const name = await item.findElement(By.css(this.itemNamesLocator)).getText();
            if (name === itemName) {
                await item.findElement(By.css(this.addToCartButtonsLocator)).click();
                break;
            }
        }
    }

    async getSortingOptions(): Promise<string[]> {
        const options = await this.driver.findElements(By.css('.product_sort_container option'));
        return Promise.all(options.map(opt => opt.getText()));
    }
}
