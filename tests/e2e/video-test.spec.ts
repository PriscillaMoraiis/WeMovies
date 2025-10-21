import { test, expect } from '@playwright/test';

test.describe('Teste de Vídeo - Evidência', () => {
  
  test('Deve gravar vídeo da execução', async ({ page }) => {
    console.log('🎥 INICIANDO GRAVAÇÃO DE VÍDEO...');
    
    // Acessar a página
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    console.log('✅ Página carregada');
    
    // Aguardar carregamento
    await page.waitForLoadState('domcontentloaded');
    console.log('✅ DOM carregado');
    
    // Verificar título
    const title = await page.title();
    console.log(`📄 Título: ${title}`);
    
    // Aguardar um pouco para garantir que o vídeo seja gravado
    await page.waitForTimeout(3000);
    
    // Procurar por elementos
    const buttons = page.locator('button');
    const buttonCount = await buttons.count();
    console.log(`🔘 Botões encontrados: ${buttonCount}`);
    
    // Clicar em um botão se existir
    if (buttonCount > 0) {
      await buttons.first().click();
      console.log('✅ Botão clicado');
      await page.waitForTimeout(2000);
    }
    
    // Tirar screenshot
    await page.screenshot({ path: 'test-results/video-test-screenshot.png', fullPage: true });
    
    console.log('🎥 VÍDEO GRAVADO COM SUCESSO!');
    console.log('📁 Localização: test-results/[pasta-do-teste]/video.webm');
  });
});
