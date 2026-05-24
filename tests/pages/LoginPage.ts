import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/prihlaseni');
  }

  async login(email: string, password: string) {
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Heslo').fill(password);
    await this.page.getByRole('button', { name: 'Přihlásit' }).click();
  }
}