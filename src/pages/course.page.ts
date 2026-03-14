import { Locator, expect} from '@playwright/test';
import { BasePage } from './base.page.js';

type ActivityType = 'Text and media area' |
                    'URL' |
                    'Page';

export class CoursePage extends BasePage {
   private readonly editModeCheckbox = this.page.locator('input[name="setmode"]');
   private readonly sectionsContent = this.page.locator('li.course-section');
   private readonly contentChooser = this.page.locator('.tab-pane.active > .optionscontainer');
   private readonly sectionsIndex = this.page.locator('#course-index > .courseindex-section');
   private readonly modalRoot = this.page.locator('.modal-dialog');

   private readonly modal = {
      root: this.modalRoot,
      content: this.modalRoot.locator('.modal-body'),
      deleteButton: this.modalRoot.getByRole('button', { name: 'Delete' }),
   } as const;

   activityLocatorInIndex(sectionIndex: number, name: string): Locator {
      return this.sectionsIndex.nth(sectionIndex).getByText(name);
   }

   activityLocatorInContent(sectionIndex: number, description: string): Locator {
      return this.sectionsContent.nth(sectionIndex).getByText(description);
   }

   async turnEditModeOn(): Promise<void> {
      if (!(await this.editModeCheckbox.isChecked())) {
         await this.editModeCheckbox.check();
         await expect(this.page.locator('body')).toHaveClass(/editing/);
      }
   }

   async turnEditModeOff(): Promise<void> {
      if (await this.editModeCheckbox.isChecked()) {
         await this.editModeCheckbox.uncheck();
         await expect(this.page.locator('body')).not.toHaveClass(/editing/);
      }
   }

   async addActivityOrResourceToSection(sectionIndex: number, activityName: ActivityType): Promise<void> {
      await this.sectionsContent.first().waitFor({ state: 'visible' });
      const sectionsContentCount = await this.sectionsContent.count(); 

      if (sectionsContentCount === 0) {
         throw new Error('There are no sections in this course!');
      }

      if (sectionsContentCount < sectionIndex + 1) {
         throw new Error(`There is no section with index '${sectionIndex}'!`);
      }

      const chosenSection = this.sectionsContent.nth(sectionIndex);
      const addActivityOrResourceButton = chosenSection.locator('.activity-add-text');
      await addActivityOrResourceButton.click();

      await this.contentChooser.getByRole('link', { name: activityName }).click();
   }

   async deleteActivityFromSection(sectionIndex: number, activityDescription: string): Promise<void> {
      await this.turnEditModeOn();

      await this.sectionsContent.first().waitFor({ state: 'visible' });
      const chosenSection = this.sectionsContent.nth(sectionIndex);

      const activityItem = chosenSection.locator('li.activity').filter({ hasText: activityDescription }).first();

      const editMenuButton = activityItem.locator('.activity-actions .dropdown-toggle');
      await editMenuButton.click();

      const deleteOption = activityItem.locator('.dropdown-item.editing_delete');
      await deleteOption.click();

      await this.modalClickDelete();
      await expect(activityItem).toBeHidden();
   }

   private async modalClickDelete(): Promise<void> {
      await expect(this.modal.content).toContainText('This will delete');
      await this.modal.deleteButton.click();
   }
}