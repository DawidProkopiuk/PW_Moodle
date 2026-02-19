import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
   private readonly usernameField: Locator;
   private readonly passwordField: Locator;
   private readonly loginButton: Locator;
   private readonly toggleSensitiveButton: Locator;

   constructor(page: Page) {
      super(page);

      this.usernameField = page.getByLabel('Username');
      this.passwordField = page.getByLabel('Password');
      this.loginButton = page.getByRole('button', { name: 'Log in' });
      this.toggleSensitiveButton = page.locator('button[aria-label="Toggle sensitive"]');
   }

   private async waitForPageReady() {
      await expect(this.toggleSensitiveButton).toBeAttached();
   }

   private async inputLogin(login: string) {
      await this.usernameField.fill(login);
   }

   private async inputPassword(password: string) {
      await this.passwordField.fill(password);
   }

   private async clickLoginButton() {
      await this.loginButton.click();
   }

   async login(login: string, password: string) {
      await this.waitForPageReady();
      await this.inputLogin(login);
      await this.inputPassword(password);
      await this.clickLoginButton();
   }
}