import { Page, Locator, FrameLocator } from '@playwright/test';
import { BaseActivityPage } from './baseActivity.page';

export class TextAndMediaAreaPage extends BaseActivityPage {
   private readonly mainName: Locator;
   private readonly editorFrame: FrameLocator;
   private readonly editorBody: Locator;

   constructor(page: Page) {
      super(page);

      this.mainName = page.locator('#id_name');
      this.editorFrame = page.frameLocator('#id_introeditor_ifr');
      this.editorBody = this.editorFrame.locator('body');
   }

   async fillName(name: string) {
      await this.mainName.fill(name);
   }

   async fillDescription(description: string) {
      await this.editorBody.waitFor({ state: 'visible' });
      await this.editorBody.fill(description);
   }
}