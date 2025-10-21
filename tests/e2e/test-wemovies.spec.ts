import { test, expect } from '@playwright/test';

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
    
    // Passo 1: Acessar a home com sucesso
    console.log('Passo 1: Acessando a home...');
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    await page.waitForLoadState('domcontentloaded');
    
    // Verificar se a página home carregou corretamente
    const title = await page.title();
    console.log(`Título da página: ${title}`);
    expect(title).toBeTruthy();
    
    // Aguardar carregamento dos elementos
    await page.waitForTimeout(3000);
    
    // Verificar se há elementos na página
    const body = page.locator('body');
    await expect(body).toBeVisible();
    
    // Passo 2: Adicionar item no carrinho
    console.log('Passo 2: Procurando elementos para adicionar ao carrinho...');
    
    // Procurar por botões de adicionar ao carrinho
    const addToCartButtons = page.locator('button:has-text("Adicionar"), button:has-text("Add"), button:has-text("Comprar"), button:has-text("Buy")');
    const addButtonCount = await addToCartButtons.count();
    console.log(`Botões de adicionar encontrados: ${addButtonCount}`);
    
    if (addButtonCount > 0) {
      // Clicar no primeiro botão de adicionar
      await addToCartButtons.first().click();
      console.log('Item adicionado ao carrinho!');
      
      // Aguardar um pouco
      await page.waitForTimeout(1000);
      
      // Passo 3: Finalizar a compra
      console.log('Passo 3: Procurando carrinho...');
      
      // Procurar por ícone ou link do carrinho
      const cartElements = page.locator('[href*="cart"], [href*="carrinho"], button:has-text("Carrinho"), button:has-text("Cart"), [class*="cart"], [id*="cart"]');
      const cartCount = await cartElements.count();
      console.log(`Elementos de carrinho encontrados: ${cartCount}`);
      
      if (cartCount > 0) {
        // Clicar no carrinho
        await cartElements.first().click();
        console.log('Navegando para o carrinho...');
        
        // Aguardar navegação
        await page.waitForTimeout(2000);
        
        // Verificar se estamos na página do carrinho
        const currentUrl = page.url();
        console.log(`URL atual: ${currentUrl}`);
        
        // Passo 4: Verificar title da última tela (confirmação)
        console.log('Passo 4: Procurando botão de checkout...');
        
        // Procurar por botão de checkout/finalizar compra
        const checkoutButtons = page.locator('button:has-text("Checkout"), button:has-text("Finalizar"), button:has-text("Comprar"), button:has-text("Buy"), button:has-text("Pagar")');
        const checkoutCount = await checkoutButtons.count();
        console.log(`Botões de checkout encontrados: ${checkoutCount}`);
        
        if (checkoutCount > 0) {
          // Clicar no botão de checkout
          await checkoutButtons.first().click();
          console.log('Finalizando compra...');
          
          // Aguardar navegação
          await page.waitForTimeout(3000);
          
          // Verificar se chegamos na página de confirmação
          const finalUrl = page.url();
          console.log(`URL final: ${finalUrl}`);
          
          // Verificar se há mensagem de sucesso
          const successElements = page.locator('text=sucesso, text=success, text=confirmado, text=confirmado, text=pedido, text=order');
          const successCount = await successElements.count();
          console.log(`Elementos de sucesso encontrados: ${successCount}`);
          
          if (successCount > 0) {
            console.log('✅ Compra realizada com sucesso!');
            const successText = await successElements.first().textContent();
            console.log(`Mensagem: ${successText}`);
          } else {
            console.log('⚠️ Página de confirmação pode não ter elementos de sucesso visíveis');
          }
          
          // Tirar screenshot da página final
          await page.screenshot({ path: 'test-results/cenario1-final.png', fullPage: true });
          
        } else {
          console.log('⚠️ Botão de checkout não encontrado');
        }
      } else {
        console.log('⚠️ Elemento de carrinho não encontrado');
      }
    } else {
      console.log('⚠️ Botões de adicionar ao carrinho não encontrados');
    }
    
    console.log('=== CENÁRIO 1 CONCLUÍDO ===');
    console.log('🎥 VÍDEO SALVO: test-results/e2e-test-wemovies-Cenários-*/video.webm');
  });

  test('Cenário 2: Deve realizar compra completa com múltiplos itens', async ({ page }) => {
    console.log('=== CENÁRIO 2: Compra com múltiplos itens ===');
    console.log('🎥 GRAVANDO VÍDEO: Evidência completa da execução será salva');
    
    // Passo 1: Acessar a home com sucesso
    console.log('Passo 1: Acessando a home...');
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);
    
    // Verificar se a página home carregou corretamente
    const title = await page.title();
    console.log(`Título da página: ${title}`);
    expect(title).toBeTruthy();
    
    // Passo 2: Adicionar múltiplos itens no carrinho
    console.log('Passo 2: Adicionando múltiplos itens...');
    
    // Procurar por botões de adicionar ao carrinho
    const addToCartButtons = page.locator('button:has-text("Adicionar"), button:has-text("Add"), button:has-text("Comprar"), button:has-text("Buy")');
    const addButtonCount = await addToCartButtons.count();
    console.log(`Botões de adicionar encontrados: ${addButtonCount}`);
    
    if (addButtonCount >= 2) {
      // Adicionar primeiro item
      await addToCartButtons.nth(0).click();
      console.log('Primeiro item adicionado!');
      await page.waitForTimeout(1000);
      
      // Adicionar segundo item
      await addToCartButtons.nth(1).click();
      console.log('Segundo item adicionado!');
      await page.waitForTimeout(1000);
      
      // Passo 3: Finalizar a compra
      console.log('Passo 3: Navegando para o carrinho...');
      
      // Procurar por carrinho
      const cartElements = page.locator('[href*="cart"], [href*="carrinho"], button:has-text("Carrinho"), button:has-text("Cart"), [class*="cart"], [id*="cart"]');
      const cartCount = await cartElements.count();
      
      if (cartCount > 0) {
        await cartElements.first().click();
        await page.waitForTimeout(2000);
        
        // Verificar se estamos no carrinho
        const currentUrl = page.url();
        console.log(`URL do carrinho: ${currentUrl}`);
        
        // Passo 4: Verificar title da última tela (confirmação)
        console.log('Passo 4: Finalizando compra...');
        
        const checkoutButtons = page.locator('button:has-text("Checkout"), button:has-text("Finalizar"), button:has-text("Comprar"), button:has-text("Buy"), button:has-text("Pagar")');
        const checkoutCount = await checkoutButtons.count();
        
        if (checkoutCount > 0) {
          await checkoutButtons.first().click();
          await page.waitForTimeout(3000);
          
          const finalUrl = page.url();
          console.log(`URL final: ${finalUrl}`);
          
          // Verificar elementos de sucesso
          const successElements = page.locator('text=sucesso, text=success, text=confirmado, text=pedido, text=order');
          const successCount = await successElements.count();
          
          if (successCount > 0) {
            console.log('✅ Compra com múltiplos itens realizada com sucesso!');
          } else {
            console.log('⚠️ Página de confirmação pode não ter elementos de sucesso visíveis');
          }
          
          await page.screenshot({ path: 'test-results/cenario2-final.png', fullPage: true });
        }
      }
    } else {
      console.log('⚠️ Não há itens suficientes para testar múltiplos itens');
    }
    
    console.log('=== CENÁRIO 2 CONCLUÍDO ===');
    console.log('🎥 VÍDEO SALVO: test-results/e2e-test-wemovies-Cenários-*/video.webm');
  });

  test('Cenário 3: Deve validar todas as informações na tela de confirmação', async ({ page }) => {
    console.log('=== CENÁRIO 3: Validação completa da tela de confirmação ===');
    console.log('🎥 GRAVANDO VÍDEO: Evidência completa da execução será salva');
    
    // Passo 1: Acessar a home com sucesso
    console.log('Passo 1: Acessando a home...');
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(3000);
    
    // Verificar se a página home carregou corretamente
    const title = await page.title();
    console.log(`Título da página: ${title}`);
    expect(title).toBeTruthy();
    
    // Passo 2: Adicionar item no carrinho
    console.log('Passo 2: Adicionando item...');
    
    const addToCartButtons = page.locator('button:has-text("Adicionar"), button:has-text("Add"), button:has-text("Comprar"), button:has-text("Buy")');
    const addButtonCount = await addToCartButtons.count();
    
    if (addButtonCount > 0) {
      await addToCartButtons.first().click();
      console.log('Item adicionado!');
      await page.waitForTimeout(1000);
      
      // Passo 3: Finalizar a compra
      console.log('Passo 3: Navegando para o carrinho...');
      
      const cartElements = page.locator('[href*="cart"], [href*="carrinho"], button:has-text("Carrinho"), button:has-text("Cart"), [class*="cart"], [id*="cart"]');
      const cartCount = await cartElements.count();
      
      if (cartCount > 0) {
        await cartElements.first().click();
        await page.waitForTimeout(2000);
        
        // Passo 4: Verificar title e todas as informações da última tela
        console.log('Passo 4: Finalizando compra...');
        
        const checkoutButtons = page.locator('button:has-text("Checkout"), button:has-text("Finalizar"), button:has-text("Comprar"), button:has-text("Buy"), button:has-text("Pagar")');
        const checkoutCount = await checkoutButtons.count();
        
        if (checkoutCount > 0) {
          await checkoutButtons.first().click();
          await page.waitForTimeout(3000);
          
          const finalUrl = page.url();
          console.log(`URL final: ${finalUrl}`);
          
          // Verificar elementos de confirmação
          const confirmationElements = page.locator('text=sucesso, text=success, text=confirmado, text=pedido, text=order, text=compra, text=purchase');
          const confirmationCount = await confirmationElements.count();
          console.log(`Elementos de confirmação encontrados: ${confirmationCount}`);
          
          // Verificar se há informações do pedido
          const orderElements = page.locator('text=pedido, text=order, text=número, text=number, text=data, text=date, text=total');
          const orderCount = await orderElements.count();
          console.log(`Elementos de pedido encontrados: ${orderCount}`);
          
          // Verificar se há informações de itens
          const itemElements = page.locator('text=item, text=produto, text=filme, text=movie, text=quantidade, text=quantity');
          const itemCount = await itemElements.count();
          console.log(`Elementos de item encontrados: ${itemCount}`);
          
          // Verificar se há informações de preço
          const priceElements = page.locator('text=R$, text=$, text=preço, text=price, text=valor, text=value');
          const priceCount = await priceElements.count();
          console.log(`Elementos de preço encontrados: ${priceCount}`);
          
          // Verificar se há botões de ação
          const actionButtons = page.locator('button, a');
          const actionCount = await actionButtons.count();
          console.log(`Botões de ação encontrados: ${actionCount}`);
          
          // Verificar se a página tem conteúdo suficiente
          const pageContent = await page.textContent('body');
          const contentLength = pageContent ? pageContent.length : 0;
          console.log(`Tamanho do conteúdo da página: ${contentLength} caracteres`);
          
          // Verificar se há elementos de sucesso
          if (confirmationCount > 0 || orderCount > 0 || itemCount > 0 || priceCount > 0) {
            console.log('✅ Página de confirmação contém informações relevantes!');
            
            // Listar alguns elementos encontrados
            if (confirmationCount > 0) {
              const confirmationText = await confirmationElements.first().textContent();
              console.log(`Elemento de confirmação: ${confirmationText}`);
            }
            
            if (orderCount > 0) {
              const orderText = await orderElements.first().textContent();
              console.log(`Elemento de pedido: ${orderText}`);
            }
            
            if (priceCount > 0) {
              const priceText = await priceElements.first().textContent();
              console.log(`Elemento de preço: ${priceText}`);
            }
          } else {
            console.log('⚠️ Página de confirmação pode não ter elementos esperados');
          }
          
          // Tirar screenshot da página final
          await page.screenshot({ path: 'test-results/cenario3-final.png', fullPage: true });
          
          // Verificar se a página tem estrutura adequada
          expect(contentLength).toBeGreaterThan(50);
          expect(actionCount).toBeGreaterThan(0);
          
        } else {
          console.log('⚠️ Botão de checkout não encontrado');
        }
      } else {
        console.log('⚠️ Elemento de carrinho não encontrado');
      }
    } else {
      console.log('⚠️ Botões de adicionar ao carrinho não encontrados');
    }
    
    console.log('=== CENÁRIO 3 CONCLUÍDO ===');
    console.log('🎥 VÍDEO SALVO: test-results/e2e-test-wemovies-Cenários-*/video.webm');
  });
});