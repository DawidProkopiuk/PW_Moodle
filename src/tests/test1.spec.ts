import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page.js';
import { LoginPage } from '../pages/login.page.js';
import { CourseManagementPage } from '../pages/courseManagement.page.js';
import { CoursePage } from '../pages/course.page.js';
import { TextAndMediaAreaPage } from '../pages/activities/textAndMediaArea.page.js';

const LOGIN = process.env.LOGIN!;
const PASSWORD = process.env.PASSWORD!;


test('Validation of course editing features', async({ page })=> {
   await page.goto('/');

   const homePage = new HomePage(page);
   await homePage.clickLogin();

   const loginPage = new LoginPage(page);
   await loginPage.login(LOGIN, PASSWORD);

   const courseManagementPage = new CourseManagementPage(page);
   await courseManagementPage.navigate();
   await courseManagementPage.selectCategory('Category 1');
   await courseManagementPage.changeCoursesViewPerPage('All');
   await courseManagementPage.pickRandomCourse();

   const coursePage = new CoursePage(page);
   await coursePage.turnEditModeOn();
   await coursePage.addActivityOrResourceToSection(0, 'Text and media area');
   
   const activityName = `Title_721 - ${Date.now()}`;
   const activityDescription = 'Description_721';
   const textAndMediaAreaPage = new TextAndMediaAreaPage(page);
   await textAndMediaAreaPage.fillName(activityName);
   await textAndMediaAreaPage.fillDescription(activityDescription);
   await textAndMediaAreaPage.saveAndReturn();
   await expect(coursePage.activityLocatorInIndex(0, activityName)).toBeVisible();
   await expect(coursePage.activityLocatorInContent(0, activityDescription)).toBeVisible();

   await coursePage.deleteActivityFromSection(0, activityDescription);
   await expect(coursePage.activityLocatorInIndex(0, activityName)).toBeHidden();
   await expect(coursePage.activityLocatorInContent(0, activityDescription)).toBeHidden();
});