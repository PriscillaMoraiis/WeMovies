import { Page } from '@playwright/test';

/**
 * Classe base simplificada para páginas do WeMovies
 * Mantém apenas funcionalidades essenciais para test-wemovies.spec.ts
 */
export abstract class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Aguarda a página carregar completamente
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Aguarda um tempo específico
   */
  async wait(ms: number): Promise<void> {
    await this.page.waitForTimeout(ms);
  }
}
