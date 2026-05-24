import { Page } from '@playwright/test';

export class ApplicationFormPage {
  constructor(private page: Page) {}

  async selectTerm(termLabel: string) {
    await this.page.getByRole('row', { name: 'Termín:' }).locator('button').click();
    await this.page.locator('a[role="option"]').filter({ hasText: termLabel }).first().click();
    await this.page.keyboard.press('Escape');
  }

  async fillStudentDetails(firstName: string, lastName: string) {
    await this.page.locator('#forename').fill(firstName);
    await this.page.locator('#surname').fill(lastName);
  }

  async fillDateOfBirth(date: string) {
    await this.page.locator('#birthday').fill(date);
  }

  async selectPaymentMethod() {
    await this.page.locator('label[for="payment_transfer"]').click();
  }

  async acceptTermsAndConditions() {
    await this.page.locator('label[for="terms_conditions"]').click();
  }

  async submit() {
    await this.page.getByRole('button', { name: 'Vytvořit přihlášku' }).click();
  }
}