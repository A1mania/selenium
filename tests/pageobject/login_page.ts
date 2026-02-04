import { Layout } from './layout';
import { By, WebDriver } from "selenium-webdriver";

export class LoginPage extends Layout {
    protected driver: WebDriver;

    protected url = 'https://www.saucedemo.com/'
   
    private usernameInputLocator = '[data-test="username"]';
    private passwordInputLocator = '[data-test="password"]';
    private loginButtonLocator = '[data-test="login-button"]';
    private errorMessageLocator = '[data-test="error"]';

    constructor(driver: WebDriver) {
        super(driver);
        this.driver = driver;
    }

    get title() {
        return this.driver.getTitle();
    }

    get usernameInput() {
        return this.driver.findElement(By.css(this.usernameInputLocator));
    }

     get passwordInput() {
        return this.driver.findElement(By.css(this.passwordInputLocator));
    }

    get loginButton() {
        return this.driver.findElement(By.css(this.loginButtonLocator));
    }

    get errorMessage() {
        return this.driver.findElement(By.css(this.errorMessageLocator));
    }

    async navigate () {       
         if (!this.url) throw new Error("URL is not difined for this page");

        await this.driver.get(this.url);
    }

    async quit() {
        await this.driver.quit();
    }

    async clickLoginButton() {
      await (await this.loginButton).click();
      }

   async login(username: string, password: string) {
      await (await this.usernameInput).sendKeys(username);
      await (await this.passwordInput).sendKeys(password);
      await (await this.loginButton).click();
      }
}