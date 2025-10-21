import { test, expect } from '@playwright/test';

test.describe('WeMovies - Teste Básico', () => {
  test('deve carregar a página inicial', async ({ page }) => {
    // Navegar para a página
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    
    // Aguardar carregamento
    await page.waitForLoadState('networkidle');
    
    // Verificar se a página carregou
    await expect(page).toHaveURL(/wemovies-qa/);
    
    // Verificar se há conteúdo na página
    await expect(page.locator('body')).toBeVisible();
    
    // Tirar screenshot
    await page.screenshot({ path: 'test-results/screenshots/basic-test.png' });
  });
});
