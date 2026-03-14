import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page.js';

export class LoginPage extends BasePage {
   private readonly usernameField = this.page.getByLabel('Username');
   private readonly passwordField = this.page.getByLabel('Password');
   private readonly loginButton = this.page.getByRole('button', { name: 'Log in' });
   private readonly toggleSensitiveButton = this.page.locator('button[aria-label="Toggle sensitive"]');

   private async waitForPageReady(): Promise<void> {
      await expect(this.toggleSensitiveButton).toBeAttached();
   }

   private async inputLogin(login: string): Promise<void> {
      await this.usernameField.fill(login);
   }

   private async inputPassword(password: string): Promise<void> {
      await this.passwordField.fill(password);
   }

   private async clickLoginButton(): Promise<void> {
      await this.loginButton.click();
   }

   async login(login: string, password: string): Promise<void> {
      await this.waitForPageReady();
      await this.inputLogin(login);
      await this.inputPassword(password);
      await this.clickLoginButton();
   }
}