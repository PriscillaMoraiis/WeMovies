import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object simplificado para a página Home do WeMovies
 * Mantém apenas funcionalidades essenciais para test-wemovies.spec.ts
 */
export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navega para a página home
   */
  async navigateToHome(): Promise<void> {
    await this.page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    await this.waitForPageLoad();
  }
}
