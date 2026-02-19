import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class BaseActivityPage extends BasePage {
   protected readonly saveAndReturnButton: Locator;

   constructor(page: Page) {
      super(page);

      this.saveAndReturnButton = page.getByRole('button', { name: 'Save and return to course' });
   }

   async saveAndReturn() {
      await this.saveAndReturnButton.click();
   }
}