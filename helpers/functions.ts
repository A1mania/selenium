import { Builder } from "selenium-webdriver"
import "chromedriver";

export async function visitPage(url: string) {
    const driver = await new Builder().forBrowser('chrome').build();
    await driver.manage().window().maximize();
    await driver.get(url);
    return driver.quit();
}