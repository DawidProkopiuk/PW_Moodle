import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page.js';

export abstract class BaseActivityPage extends BasePage {
   private readonly saveAndReturnButton = this.page.getByRole('button', { name: 'Save and return to course' });

   async saveAndReturn(): Promise<void> {
      await this.saveAndReturnButton.click();
   }
}