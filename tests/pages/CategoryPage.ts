import { Page } from '@playwright/test';

export class CategoryPage {
  constructor(private page: Page) {}

  async selectProgramovani() {
    await this.page.getByRole('link', { name: 'Více informací' }).nth(1).click();
  }

  async selectPython() {
    await this.page.getByRole('link', { name: 'Vytvořit přihlášku' }).nth(1).click();
  }
}