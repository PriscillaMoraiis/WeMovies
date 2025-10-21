import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object simplificado para a página de Compra Realizada do WeMovies
 * Mantém apenas funcionalidades essenciais para test-wemovies.spec.ts
 */
export class OrderConfirmationPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navega para a página de confirmação de pedido
   */
  async navigateToOrderConfirmation(): Promise<void> {
    await this.page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/order-confirmation');
    await this.waitForPageLoad();
  }
}
