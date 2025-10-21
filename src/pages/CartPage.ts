import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object simplificado para a página do Carrinho do WeMovies
 * Mantém apenas funcionalidades essenciais para test-wemovies.spec.ts
 */
export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navega para a página do carrinho
   */
  async navigateToCart(): Promise<void> {
    await this.page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/cart');
    await this.waitForPageLoad();
  }
}
