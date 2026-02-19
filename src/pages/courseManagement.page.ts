import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

const COURSE_MANAGEMENT_URL = '/course/management.php';

type ViewPerPage = '5' | '10' | '20' | '50' | '100' | 'All';

export class CourseManagementPage extends BasePage {
   private readonly categoriesPanel: Locator;
   private readonly courseListingPanel: Locator;
   private readonly courseDetailCard: Locator;
   private readonly coursesLinks: Locator;
   private readonly viewPerPageButton: Locator;
   private readonly viewPerPageOptions: Locator;

   constructor(page: Page) {
      super(page);

      this.categoriesPanel = page.locator('#category-listing');
      this.courseListingPanel = page.locator('.course-listing[data-category="1"]');
      this.courseDetailCard = page.locator('#course-detail > .course-detail.card');
      this.coursesLinks = this.courseListingPanel.locator('.coursename');
      this.viewPerPageButton = page.getByRole('button', { name: /Per page/i });
      this.viewPerPageOptions = this.page.locator('#action-menu-3-menu .dropdown-item');
   }

   async navigate() {
      await this.page.goto(COURSE_MANAGEMENT_URL);
   }

   async selectCategory(categoryName: string) {
      const categoryLink = this.categoriesPanel.getByRole('link', { name: categoryName });
      await categoryLink.click();
   }

   async openCurrentCoursePage() {
      const viewButton = this.courseDetailCard.getByText('View');
      await viewButton.click();
   }

   async pickRandomCourse() {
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

   async changeCoursesViewPerPage(option: ViewPerPage) {
      await this.viewPerPageButton.click();
      
      const chosenOption = this.viewPerPageOptions.getByText(option, { exact: true });
      await chosenOption.click();
   }
}