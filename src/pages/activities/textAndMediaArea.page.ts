import { Page, Locator, FrameLocator } from '@playwright/test';
import { BaseActivityPage } from './baseActivity.page.js';

export class TextAndMediaAreaPage extends BaseActivityPage {
   private readonly mainName = this.page.locator('#id_name');
   private readonly editorFrame = this.page.frameLocator('#id_introeditor_ifr');
   private readonly editorBody = this.editorFrame.locator('body');

   async fillName(name: string): Promise<void> {
      await this.mainName.fill(name);
   }

   async fillDescription(description: string): Promise<void> {
      await this.editorBody.waitFor({ state: 'visible' });
      await this.editorBody.fill(description);
   }
}