import { Page } from '@playwright/test';

export class ApplicationsPage {
  constructor(private page: Page) {}

  async clickCreateNewApplication() {
    await this.page.getByRole('link', { name: 'Vytvořit novou přihlášku' }).click();
  }
}