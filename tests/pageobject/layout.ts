import { By, WebDriver } from "selenium-webdriver";

export class Layout {
  protected driver: WebDriver;

  private menuButtonLocator = "#react-burger-menu-btn";
  private cartBadgeLocator = ".shopping_cart_badge";
  private logOutLinkLocator = "#logout_sidebar_link";

  constructor(driver: WebDriver) {
    this.driver = driver;
  }

  get menuButton() {
    return this.driver.findElement(By.css(this.menuButtonLocator));
  }

  get cartBadge() {
    return this.driver.findElement(By.css(this.cartBadgeLocator));
  }

  get logOutLink() {
    return this.driver.findElement(By.css(this.logOutLinkLocator));
  }

  async openMenu() {
    await (await this.menuButton).click();
  }

  async openMenuIfClosed() {
    const menuWrap = await this.driver.findElement(By.css(".bm-menu-wrap"));
    const ariaHidden = await menuWrap.getAttribute("aria-hidden");
    if (ariaHidden === "true") {
      await this.openMenu();
    }
  }

  async getCartBadgeCount(): Promise<number> {
    const text = await this.cartBadge.getText();
    return text ? Number(text) : 0;
  }
}
