import { LoginPage } from "./login_page";
import { InventoryPage } from "./inventory_page";
import { Layout } from "./layout";
import { WebDriver } from "selenium-webdriver";

export class SwagLabs {
  readonly loginPage: LoginPage;
  readonly inventoryPage: InventoryPage;
  readonly layout: Layout;

  constructor(public readonly driver: WebDriver) {
    this.loginPage = new LoginPage(driver);
    this.inventoryPage = new InventoryPage(driver);
    this.layout = new Layout(driver);
  }
}

