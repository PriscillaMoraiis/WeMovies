import { Page } from '@playwright/test';

/**
 * Utilitários simplificados para testes E2E do WeMovies
 * Mantém apenas funcionalidades essenciais para test-wemovies.spec.ts
 */
export class TestUtils {
  /**
   * Aguarda um tempo específico
   */
  static async wait(ms: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Tira screenshot com timestamp
   */
  static async takeScreenshot(page: Page, name: string): Promise<void> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    await page.screenshot({ 
      path: `test-results/screenshots/${name}-${timestamp}.png`,
      fullPage: true 
    });
  }
}
