import { Page } from '@playwright/test';

/**
 * Utilitários para testes E2E do WeMovies
 */
export class TestUtils {
  /**
   * Aguarda um tempo específico
   */
  static async wait(ms: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Gera um número aleatório entre min e max
   */
  static getRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /**
   * Gera uma string aleatória
   */
  static getRandomString(length: number = 8): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Formata um valor monetário para o padrão brasileiro
   */
  static formatCurrency(value: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  }

  /**
   * Extrai um valor numérico de uma string monetária
   */
  static extractCurrencyValue(currencyString: string): number {
    return parseFloat(currencyString.replace('R$', '').replace(',', '.').trim());
  }

  /**
   * Verifica se duas datas são iguais (ignorando horário)
   */
  static isSameDate(date1: Date, date2: Date): boolean {
    return date1.toDateString() === date2.toDateString();
  }

  /**
   * Aguarda uma condição ser verdadeira
   */
  static async waitForCondition(
    condition: () => Promise<boolean>,
    timeout: number = 10000,
    interval: number = 100
  ): Promise<boolean> {
    const startTime = Date.now();
    
    while (Date.now() - startTime < timeout) {
      if (await condition()) {
        return true;
      }
      await this.wait(interval);
    }
    
    return false;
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

  /**
   * Limpa dados de teste (localStorage, sessionStorage, cookies)
   */
  static async clearTestData(page: Page): Promise<void> {
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
    await page.context().clearCookies();
  }

  /**
   * Simula um usuário real com delays entre ações
   */
  static async simulateHumanBehavior(page: Page): Promise<void> {
    // Aguarda um tempo aleatório entre 100ms e 500ms
    await this.wait(this.getRandomNumber(100, 500));
  }
}
