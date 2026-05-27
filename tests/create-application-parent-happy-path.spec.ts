import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { LoginPage } from './pages/LoginPage';
import { ApplicationsPage } from './pages/ApplicationsPage';
import { CategoryPage } from './pages/CategoryPage';
import { ApplicationFormPage } from './pages/ApplicationFormPage';

const studentFirstName = faker.person.firstName();
const studentLastName = faker.person.lastName();
const startDate = new Date();
startDate.setMonth(startDate.getMonth() + 2);
const endDate = new Date(startDate);
endDate.setMonth(endDate.getMonth() + 1);

const startStr = startDate.toISOString().split('T')[0];
const endStr = endDate.toISOString().split('T')[0];

const formatCzechShort = (date: Date) =>
  `${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}.`;

const formatCzechFull = (date: Date) =>
  `${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}.${date.getFullYear()}`;

const termLabel = startDate.getFullYear() === endDate.getFullYear()
  ? `${formatCzechShort(startDate)} - ${formatCzechShort(endDate)}${endDate.getFullYear()}`
  : `${formatCzechFull(startDate)} - ${formatCzechFull(endDate)}`;

let termId: number;

test.beforeAll(async ({ request }) => {
  const response = await request.post('https://agileangels.datcj26.czechitas.online/api/terms', {
    headers: {
      'Authorization': `Bearer ${process.env.ADMIN_TOKEN}`,
      'Content-Type': 'application/json',
    },
    data: {
      category_id: 4,
      start: startStr,
      end: endStr,
      price: 5000,
    },
  });
  const term = await response.json();
  termId = term.id;
  });

test.afterAll(async ({ request }) => {
  await request.delete(`https://agileangels.datcj26.czechitas.online/api/terms/${termId}`, {
    headers: {
      'Authorization': `Bearer ${process.env.ADMIN_TOKEN}`,
    },
  });
    // NOTE: The API does not support deleting applications (only web-based cancellation exists).
  // Test data cleanup for applications is not possible via API.
  // This should be flagged as a missing API feature to the development team.
});

test('TC-01: logged-in parent can create a new course application successfully', async ({ page }) => {
const loginPage = new LoginPage(page);
const applicationsPage = new ApplicationsPage(page);
const categoryPage = new CategoryPage(page);
const applicationForm = new ApplicationFormPage(page);

// navigate to login page and log in
await loginPage.goto();
await loginPage.login('jannovak1@email.cz', 'Ahojky123*');

// verify redirect to applications page after login
await expect(page).toHaveURL(/zaci/);

// click "vytvořit novou přihlášku" to start new application
await applicationsPage.clickCreateNewApplication();

// verify category selection page is display
await expect(page.getByText('Pro vytvoření přihlášky vyberte období akce')).toBeVisible();

// select "Programování" category and "více informací" button
await categoryPage.selectProgramovani();

// verify we landed on "programování" second-level category page
await expect(page).toHaveURL(/1-programovani/);

// select "python" second-level category and select "více informací" button
await categoryPage.selectPython();

// verify we are on the new application form page
await expect(page).toHaveURL(/zaci\/pridat/);
await expect(page.getByRole('heading', { name: 'Nová přihláška' })).toBeVisible();

// open term dropdown and select the dynamically created future term
await applicationForm.selectTerm(termLabel);

// fill in student details
await applicationForm.fillStudentDetails(studentFirstName, studentLastName);
await applicationForm.fillDateOfBirth('01.01.2018');

// verify email of legal representative is pre-filled with logged-in user's email
await expect(page.locator('#email')).toHaveValue('jannovak1@email.cz');

// select payment method; accept terms and conditions and submit
await applicationForm.selectPaymentMethod();
await applicationForm.acceptTermsAndConditions();
await applicationForm.submit();

// verify success toast message is shown and we are redirected to the newly created application detail page
await expect(page.locator('.toast-message')).toBeVisible();
await expect(page).toHaveURL(/zaci\/\d+/);
});
