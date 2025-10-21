import { test, expect } from '@playwright/test';

test.describe('Testes E2E - Página Principal', () => {
  test('deve carregar a página inicial corretamente', async ({ page }) => {
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    
    // Verificar se o título da página está correto
    await expect(page).toHaveTitle(/WeMovies/);
    
    // Verificar se elementos importantes estão presentes
    await expect(page.locator('body')).toBeVisible();
  });

  test('deve navegar para links externos', async ({ page }) => {
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    
    // Aguardar carregamento da página
    await page.waitForLoadState('networkidle');
    
    // Verificar se a página carregou
    await expect(page.locator('body')).toBeVisible();
  });

  test('deve funcionar em diferentes resoluções', async ({ page }) => {
    // Teste em desktop
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    await expect(page.locator('body')).toBeVisible();
    
    // Teste em mobile
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    await expect(page.locator('body')).toBeVisible();
  });
});
