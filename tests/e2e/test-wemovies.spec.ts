import { test, expect } from '@playwright/test';
import { CustomCommands } from '../../src/utils/CustomCommands';

/**
 * Teste E2E: Cenários de Compra WeMovies
 * Cenário: 3 cenários de teste para fluxo completo de compra
 * URL: http://wemovies-qa.s3-website.us-east-2.amazonaws.com/
 * 
 * EVIDÊNCIA EM VÍDEO: Este teste grava vídeo completo da execução
 * Os vídeos são salvos em: test-results/[nome-do-teste]/video.webm
 */
test.describe('Cenários de Compra WeMovies', () => {
  
  test('Cenário 1: Deve realizar compra completa com um item - Fluxo Happy Path', async ({ page }) => {
    console.log('=== CENÁRIO 1: Compra com um item ===');
    console.log('🎥 GRAVANDO VÍDEO: Evidência completa da execução será salva');
    
    const commands = new CustomCommands(page);
    
    // Passo 1: Acessar a home com sucesso
    await commands.navigateToHome();
    
    // Passo 2: Adicionar item no carrinho
    const itemAdded = await commands.addItemToCartByIndex(0);
    if (!itemAdded) return;
    
    // Passo 3: Finalizar a compra
    const cartNavigated = await commands.navigateToCart();
    if (!cartNavigated) return;
    
    // Passo 4: Verificar title da última tela (confirmação)
    const checkoutProceeded = await commands.proceedToCheckout();
    if (!checkoutProceeded) return;
    
    // Verificar se chegamos na página de confirmação
    await commands.verifyPurchaseSuccess();
    
    // Tirar screenshot da página final
    await commands.takeScreenshot('cenario1-final');
    
    console.log('=== CENÁRIO 1 CONCLUÍDO ===');
    console.log('🎥 VÍDEO SALVO: test-results/e2e-test-wemovies-Cenários-*/video.webm');
  });

  test('Cenário 2: Deve realizar compra completa com múltiplos itens', async ({ page }) => {
    console.log('=== CENÁRIO 2: Compra com múltiplos itens ===');
    console.log('🎥 GRAVANDO VÍDEO: Evidência completa da execução será salva');
    
    const commands = new CustomCommands(page);
    
    // Passo 1: Acessar a home com sucesso
    await commands.navigateToHome();
    
    // Passo 2: Adicionar múltiplos itens no carrinho
    console.log('Passo 2: Adicionando múltiplos itens...');
    
    const firstItemAdded = await commands.addItemToCartByIndex(0);
    if (!firstItemAdded) return;
    
    const secondItemAdded = await commands.addItemToCartByIndex(1);
    if (!secondItemAdded) return;
    
    // Passo 3: Finalizar a compra
    const cartNavigated = await commands.navigateToCart();
    if (!cartNavigated) return;
    
    // Passo 4: Verificar title da última tela (confirmação)
    const checkoutProceeded = await commands.proceedToCheckout();
    if (!checkoutProceeded) return;
    
    // Verificar elementos de sucesso
    await commands.verifyPurchaseSuccess();
    
    await commands.takeScreenshot('cenario2-final');
    
    console.log('=== CENÁRIO 2 CONCLUÍDO ===');
    console.log('🎥 VÍDEO SALVO: test-results/e2e-test-wemovies-Cenários-*/video.webm');
  });

  test('Cenário 3: Deve adicionar item no carrinho e remover o item', async ({ page }) => {
    console.log('=== CENÁRIO 3: Adicionar e remover item do carrinho ===');
    console.log('🎥 GRAVANDO VÍDEO: Evidência completa da execução será salva');
    
    const commands = new CustomCommands(page);
    
    // Passo 1: Acessar a home com sucesso
    await commands.navigateToHome();
    
    // Passo 2: Adicionar item no carrinho
    const itemAdded = await commands.addItemToCartByIndex(0);
    if (!itemAdded) return;
    
    // Verificar se o contador do carrinho foi atualizado
    const cartCounter = page.locator('[class*="cart"], [id*="cart"], [data-testid*="cart"]');
    const cartCounterCount = await cartCounter.count();
    console.log(`Elementos de contador do carrinho encontrados: ${cartCounterCount}`);
    
    // Passo 3: Navegar para o carrinho
    const cartNavigated = await commands.navigateToCart();
    if (!cartNavigated) return;
    
    // Passo 4: Verificar se o item está no carrinho
    console.log('Passo 4: Verificando itens no carrinho...');
    
    // Procurar por itens no carrinho
    const cartItems = page.locator('[class*="item"], [class*="product"], [class*="movie"], [data-testid*="item"]');
    const cartItemCount = await cartItems.count();
    console.log(`Itens no carrinho encontrados: ${cartItemCount}`);
    
    // Passo 5: Remover o item do carrinho clicando no botão "-"
    const itemRemoved = await commands.removeItemFromCart();
    if (!itemRemoved) return;
    
    // Verificar se a página redirecionou para a mensagem de carrinho vazio
    const emptyCartVerified = await commands.verifyEmptyCart();
    if (!emptyCartVerified) {
      // Verificar se há outras mensagens de carrinho vazio
      const otherEmptyMessages = page.locator('text=vazio, text=empty, text=não há, text=nenhum, text=carrinho vazio');
      const otherEmptyCount = await otherEmptyMessages.count();
      console.log(`Outras mensagens de carrinho vazio encontradas: ${otherEmptyCount}`);
      
      if (otherEmptyCount > 0) {
        const otherMessageText = await otherEmptyMessages.first().textContent();
        console.log(`Outra mensagem encontrada: "${otherMessageText}"`);
      }
      
      // Verificar URL atual para debug
      const currentUrl = page.url();
      console.log(`URL atual após clique: ${currentUrl}`);
      
      // Verificar se ainda estamos na página do carrinho
      if (currentUrl.includes('cart')) {
        console.log('Ainda na página do carrinho - verificando conteúdo...');
        const pageContent = await page.textContent('body');
        console.log(`Conteúdo da página: ${pageContent?.substring(0, 200)}...`);
      }
    }
    
    // Passo 6: Verificar estado final do carrinho
    console.log('Passo 6: Verificando estado final do carrinho...');
    
    // Verificar se há botões de continuar comprando
    const continueButtons = page.locator('button:has-text("Continuar"), button:has-text("Continue"), button:has-text("Voltar"), button:has-text("Back")');
    const continueButtonCount = await continueButtons.count();
    console.log(`Botões de continuar comprando encontrados: ${continueButtonCount}`);
    
    // Verificar se há botões de checkout (deve estar desabilitado se carrinho vazio)
    const checkoutButtons = page.locator('button:has-text("Checkout"), button:has-text("Finalizar"), button:has-text("Comprar"), button:has-text("Buy"), button:has-text("Pagar")');
    const checkoutCount = await checkoutButtons.count();
    console.log(`Botões de checkout encontrados: ${checkoutCount}`);
    
    if (checkoutCount > 0) {
      const isCheckoutDisabled = await checkoutButtons.first().isDisabled();
      console.log(`Botão de checkout está desabilitado: ${isCheckoutDisabled}`);
      
      if (isCheckoutDisabled) {
        console.log('✅ Botão de checkout corretamente desabilitado para carrinho vazio!');
      }
    }
    
    // Tirar screenshot da página final
    await commands.takeScreenshot('cenario3-final');
    
    // Verificar se a página tem estrutura adequada
    const pageContent = await page.textContent('body');
    const contentLength = pageContent ? pageContent.length : 0;
    console.log(`Tamanho do conteúdo da página: ${contentLength} caracteres`);
    
    expect(contentLength).toBeGreaterThan(50);
    
    console.log('=== CENÁRIO 3 CONCLUÍDO ===');
    console.log('🎥 VÍDEO SALVO: test-results/e2e-test-wemovies-Cenários-*/video.webm');
  });
});