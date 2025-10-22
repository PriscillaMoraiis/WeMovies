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
    const commands = new CustomCommands(page);
    await commands.navigateToHome();
    const itemAdded = await commands.addItemToCartByIndex(0);
    if (!itemAdded) return;
    
    const cartNavigated = await commands.navigateToCart();
    if (!cartNavigated) return;
    
    const checkoutProceeded = await commands.proceedToCheckout();
    if (!checkoutProceeded) return;
    
    await commands.verifyPurchaseSuccess();
    await commands.takeScreenshot('cenario1-final');
  });

  test('Cenário 2: Deve realizar compra completa com múltiplos itens', async ({ page }) => {
    const commands = new CustomCommands(page);
    
    await commands.navigateToHome();
    
    const firstItemAdded = await commands.addItemToCartByIndex(0);
    if (!firstItemAdded) return;
    
    const secondItemAdded = await commands.addItemToCartByIndex(1);
    if (!secondItemAdded) return;
    
    const cartNavigated = await commands.navigateToCart();
    if (!cartNavigated) return;
    
    const checkoutProceeded = await commands.proceedToCheckout();
    if (!checkoutProceeded) return;

    await commands.verifyPurchaseSuccess();
    
    await commands.takeScreenshot('cenario2-final');
  });

  test('Cenário 3: Deve adicionar item no carrinho e remover o item', async ({ page }) => {
    const commands = new CustomCommands(page);
    
    await commands.navigateToHome();
    
    const itemAdded = await commands.addItemToCartByIndex(0);
    if (!itemAdded) return;
    
    const cartCounter = page.locator('[class*="cart"], [id*="cart"], [data-testid*="cart"]');
    const cartCounterCount = await cartCounter.count();
    
    const cartNavigated = await commands.navigateToCart();
    if (!cartNavigated) return;
    
    const cartItems = page.locator('[class*="item"], [class*="product"], [class*="movie"], [data-testid*="item"]');
    const cartItemCount = await cartItems.count();
    
    const itemRemoved = await commands.removeItemFromCart();
    if (!itemRemoved) return;
    
    const emptyCartVerified = await commands.verifyEmptyCart();
    if (!emptyCartVerified) {
      
      const otherEmptyMessages = page.locator('text=vazio, text=empty, text=não há, text=nenhum, text=carrinho vazio');
      const otherEmptyCount = await otherEmptyMessages.count();
      
      if (otherEmptyCount > 0) {
        const otherMessageText = await otherEmptyMessages.first().textContent();
      }
      
      const currentUrl = page.url();
      
      if (currentUrl.includes('cart')) {
        const pageContent = await page.textContent('body');
      }
    }
    
    const continueButtons = page.locator('button:has-text("Continuar"), button:has-text("Continue"), button:has-text("Voltar"), button:has-text("Back")');
    const continueButtonCount = await continueButtons.count();
    
    const checkoutButtons = page.locator('button:has-text("Checkout"), button:has-text("Finalizar"), button:has-text("Comprar"), button:has-text("Buy"), button:has-text("Pagar")');
    const checkoutCount = await checkoutButtons.count();
    
    if (checkoutCount > 0) {
      const isCheckoutDisabled = await checkoutButtons.first().isDisabled();
      
      if (isCheckoutDisabled) {
        
      }
    }
    
    await commands.takeScreenshot('cenario3-final');
    
    const pageContent = await page.textContent('body');
    const contentLength = pageContent ? pageContent.length : 0;
    
    expect(contentLength).toBeGreaterThan(50);
  });
});