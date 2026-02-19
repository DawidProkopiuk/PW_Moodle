import { Page, Locator, expect} from '@playwright/test';
import { BasePage } from './base.page';

type ActivityType = 'Text and media area' |
                    'URL' |
                    'Page';

export class CoursePage extends BasePage {
   private readonly editModeCheckbox: Locator;
   private readonly sectionsContent: Locator;
   private readonly contentChooser: Locator;
   private readonly sectionsIndex: Locator;
   private readonly modalDialog: Locator;
   private readonly modalDialogContent: Locator;
   private readonly modalDeleteButton: Locator;

   constructor(page: Page) {
      super(page);

      this.editModeCheckbox = this.page.locator('input[name="setmode"]');
      this.sectionsContent = this.page.locator('li.course-section');
      this.contentChooser = this.page.locator('.tab-pane.active > .optionscontainer');
      this.sectionsIndex = this.page.locator('#course-index > .courseindex-section');

      this.modalDialog = this.page.locator('.modal-dialog');
      this.modalDialogContent = this.modalDialog.locator('.modal-body');
      this.modalDeleteButton = this.modalDialog.getByRole('button', { name: 'Delete' });
   }

   async turnEditModeOn() {
      if (!(await this.editModeCheckbox.isChecked())) {
         await this.editModeCheckbox.check();
         await expect(this.page.locator('body')).toHaveClass(/editing/);
      }
   }

   async turnEditModeOff() {
      if (await this.editModeCheckbox.isChecked()) {
         await this.editModeCheckbox.uncheck();
         await expect(this.page.locator('body')).not.toHaveClass(/editing/);
      }
   }

   async addActivityOrResourceToSection(sectionIndex: number, activityName: ActivityType) {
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

   getActivityLocatorInIndex(sectionIndex: number, name: string): Locator {
      return this.sectionsIndex.nth(sectionIndex).getByText(name);
   }

   getActivityLocatorInContent(sectionIndex: number, description: string): Locator {
      return this.sectionsContent.nth(sectionIndex).getByText(description);
   }

   private async modalClickDelete() {
      await expect(this.modalDialogContent).toContainText('This will delete');
      await this.modalDeleteButton.click();
   }

   async deleteActivityFromSection(sectionIndex: number, activityDescription: string) {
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
}