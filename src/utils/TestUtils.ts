/**
 * Utilitários mínimos para testes E2E do WeMovies
 */
export class TestUtils {
  /**
   * Aguarda um tempo específico
   */
  static async wait(ms: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, ms));
  }
}
