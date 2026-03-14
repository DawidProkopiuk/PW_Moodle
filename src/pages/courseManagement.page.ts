import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page.js';

const COURSE_MANAGEMENT_URL = '/course/management.php';

type ViewPerPage = '5' | '10' | '20' | '50' | '100' | 'All';

export class CourseManagementPage extends BasePage {
   private readonly categoriesPanel = this.page.locator('#category-listing');
   private readonly courseListingPanel = this.page.locator('.course-listing[data-category="1"]');
   private readonly courseDetailCard = this.page.locator('#course-detail > .course-detail.card');
   private readonly viewPerPageButton = this.page.getByRole('button', { name: /Per page/i });
   private readonly viewPerPageOptions = this.page.locator('#action-menu-3-menu .dropdown-item');
   private readonly coursesLinks = this.courseListingPanel.locator('.coursename');

   async navigate(): Promise<void> {
      await this.page.goto(COURSE_MANAGEMENT_URL);
   }

   async selectCategory(categoryName: string): Promise<void> {
      const categoryLink = this.categoriesPanel.getByRole('link', { name: categoryName });
      await categoryLink.click();
   }

   async openCurrentCoursePage(): Promise<void> {
      const viewButton = this.courseDetailCard.getByText('View');
      await viewButton.click();
   }

   async pickRandomCourse(): Promise<void> {
      await this.courseListingPanel.waitFor({ state: 'visible' });
      await this.coursesLinks.first().waitFor({ state: 'visible' });
      const coursesCount = await this.coursesLinks.count();

      if (coursesCount === 0) {
         throw new Error('There are no courses available!');
      }

      const randomIndex = Math.floor(Math.random() * coursesCount);
      await this.coursesLinks.nth(randomIndex).click();

      await this.openCurrentCoursePage();
   }

   async changeCoursesViewPerPage(option: ViewPerPage): Promise<void> {
      await this.viewPerPageButton.click();
      
      const chosenOption = this.viewPerPageOptions.getByText(option, { exact: true });
      await chosenOption.click();
   }
}