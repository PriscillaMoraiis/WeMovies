/**
 * Utilitários mínimos para testes E2E do WeMovies
 * Mantém apenas funcionalidades essenciais utilizadas pelos Custom Commands
 */
export class TestUtils {
  /**
   * Aguarda um tempo específico
   */
  static async wait(ms: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, ms));
  }
}
