import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page.js';

export class HomePage extends BasePage {
   private readonly logInLink = this.page.getByRole('link', { name: 'Log in' });

   async clickLogin(): Promise<void> {
      await this.logInLink.click();
   }
}