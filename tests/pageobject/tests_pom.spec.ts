import { SwagLabs } from "./page_factory";
import { saucedemoData } from "./testData.ts";
import { expect } from "chai";
import { Builder, By, until, WebDriver } from "selenium-webdriver";
import "chromedriver";

describe("Swag Labs tests", () => {

  describe("Login validation", () => {
    let driver: WebDriver;
    let swagLabs: SwagLabs;

    beforeEach(async () => {
      driver = await new Builder()
        .forBrowser("chrome")
        .build();

      swagLabs = new SwagLabs(driver);

      await swagLabs.loginPage.navigate();
      await driver.wait(
        until.elementLocated(By.css('[data-test="username"]')),
        10000
      );
    });

    afterEach(async () => {
      await driver.quit();
    });

    it("try to login with no data", async () => {
      await swagLabs.loginPage.clickLoginButton();

      expect(await swagLabs.loginPage.errorMessage.getText()).to.equal(
        "Epic sadface: Username is required"
      );
    });
  });

  describe("Inventory (logged in)", () => {
    let driver: WebDriver;
    let swagLabs: SwagLabs;

    beforeEach(async () => {
      driver = await new Builder()
        .forBrowser("chrome")
        .build();

      swagLabs = new SwagLabs(driver);

      await swagLabs.loginPage.navigate();
      await driver.wait(
        until.elementLocated(By.css('[data-test="username"]')),
        10000
      );

      await swagLabs.loginPage.login("standard_user", "secret_sauce");

      await driver.wait(
        until.urlContains("/inventory.html"),
        10000
      );

      expect(await driver.getCurrentUrl()).to.equal(
        "https://www.saucedemo.com/inventory.html"
      );
    });

    afterEach(async () => {
      await driver.quit();
    });

    it("check inventory page title", async () => {
      expect(await swagLabs.inventoryPage.title.getText()).to.equal("Products");
    });

    it("check sorting options on the products page", async () => {
      const sortingList = await swagLabs.inventoryPage.getSortingOptions();
      expect(sortingList).to.deep.equal(
        saucedemoData.products.sortingOptions
      );
    });

    it("burger menu opens on product page", async () => {
      await swagLabs.inventoryPage.openMenuIfClosed();

      expect(
        await swagLabs.inventoryPage.menuWrap.getAttribute("aria-hidden")
      ).to.equal("false");
    });

    it("check remove button appears after adding item to cart", async () => {
      const firstItem = swagLabs.inventoryPage.firstItem;

      const btn = await firstItem.findElement(By.css(".btn_inventory"));
      await btn.click();

      await driver.wait(
        until.elementTextIs(swagLabs.layout.cartBadge, "1"),
        10000
      );

      expect(await swagLabs.layout.cartBadge.getText()).to.equal("1");

      const btnText = await (
        await firstItem.findElement(By.css(".btn_inventory"))
      ).getText();

      expect(btnText).to.contain("Remove");
    });
  });
});