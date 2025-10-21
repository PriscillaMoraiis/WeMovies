import { test, expect } from '@playwright/test';

test.describe('WeMovies - Testes de Smoke', () => {
  test('@smoke - deve carregar a página inicial do WeMovies', async ({ page }) => {
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    
    // Aguardar o carregamento da página
    await page.waitForLoadState('networkidle');
    
    // Verificar se a página carregou corretamente
    await expect(page).toHaveTitle(/WeMovies/);
    
    // Verificar se elementos principais estão presentes
    await expect(page.locator('body')).toBeVisible();
    
    // Tirar screenshot para documentação
    await page.screenshot({ path: 'test-results/screenshots/homepage-loaded.png' });
  });

  test('@smoke - deve verificar elementos básicos da interface', async ({ page }) => {
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    await page.waitForLoadState('networkidle');
    
    // Verificar se há elementos de navegação
    const navigation = page.locator('nav, header, .navbar, .menu');
    if (await navigation.count() > 0) {
      await expect(navigation.first()).toBeVisible();
    }
    
    // Verificar se há conteúdo principal
    const mainContent = page.locator('main, .main-content, .content, #main');
    if (await mainContent.count() > 0) {
      await expect(mainContent.first()).toBeVisible();
    }
    
    // Verificar se há footer
    const footer = page.locator('footer, .footer');
    if (await footer.count() > 0) {
      await expect(footer.first()).toBeVisible();
    }
  });

  test('@smoke - deve funcionar em diferentes resoluções', async ({ page }) => {
    // Teste em desktop
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('body')).toBeVisible();
    await page.screenshot({ path: 'test-results/screenshots/desktop-view.png' });
    
    // Teste em tablet
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('body')).toBeVisible();
    await page.screenshot({ path: 'test-results/screenshots/tablet-view.png' });
    
    // Teste em mobile
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('body')).toBeVisible();
    await page.screenshot({ path: 'test-results/screenshots/mobile-view.png' });
  });
});
