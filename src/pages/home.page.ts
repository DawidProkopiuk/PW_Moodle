import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
   private readonly logInLink: Locator;

   constructor(page: Page) {
      super(page);

      this.logInLink = page.getByRole('link', { name: 'Log in' });
   }

   async clickLogin() {
      await this.logInLink.click();
   }
}