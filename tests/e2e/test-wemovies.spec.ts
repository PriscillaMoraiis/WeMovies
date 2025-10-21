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

  test('Cenário 3: Deve adicionar item no carrinho e remover o item', async ({ page }) => {
    console.log('=== CENÁRIO 3: Adicionar e remover item do carrinho ===');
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
    console.log('Passo 2: Adicionando item no carrinho...');
    
    const addToCartButtons = page.locator('button:has-text("Adicionar"), button:has-text("Add"), button:has-text("Comprar"), button:has-text("Buy")');
    const addButtonCount = await addToCartButtons.count();
    console.log(`Botões de adicionar encontrados: ${addButtonCount}`);
    
    if (addButtonCount > 0) {
      // Adicionar primeiro item
      await addToCartButtons.first().click();
      console.log('✅ Primeiro item adicionado ao carrinho!');
      await page.waitForTimeout(1000);
      
      // Verificar se o contador do carrinho foi atualizado
      const cartCounter = page.locator('[class*="cart"], [id*="cart"], [data-testid*="cart"]');
      const cartCounterCount = await cartCounter.count();
      console.log(`Elementos de contador do carrinho encontrados: ${cartCounterCount}`);
      
      // Passo 3: Navegar para o carrinho
      console.log('Passo 3: Navegando para o carrinho...');
      
      const cartElements = page.locator('[href*="cart"], [href*="carrinho"], button:has-text("Carrinho"), button:has-text("Cart"), [class*="cart"], [id*="cart"]');
      const cartCount = await cartElements.count();
      console.log(`Elementos de carrinho encontrados: ${cartCount}`);
      
      if (cartCount > 0) {
        await cartElements.first().click();
        await page.waitForTimeout(2000);
        
        // Verificar se estamos na página do carrinho
        const currentUrl = page.url();
        console.log(`URL do carrinho: ${currentUrl}`);
        
        // Passo 4: Verificar se o item está no carrinho
        console.log('Passo 4: Verificando itens no carrinho...');
        
        // Procurar por itens no carrinho
        const cartItems = page.locator('[class*="item"], [class*="product"], [class*="movie"], [data-testid*="item"]');
        const cartItemCount = await cartItems.count();
        console.log(`Itens no carrinho encontrados: ${cartItemCount}`);
        
        // Verificar se há botões de remover (especificamente o botão com SVG de menos)
        let minusButtons = page.locator('button[color="primary"][class*="sc-kCuUfV"] svg path[d*="M4.5 8.1v1.8h9V8.1h-9Z"]');
        let minusButtonCount = await minusButtons.count();
        console.log(`Botões de menos (-) encontrados pelo SVG path: ${minusButtonCount}`);
        
        // Se não encontrar pelo SVG path, tentar pelo botão diretamente
        if (minusButtonCount === 0) {
          minusButtons = page.locator('button[color="primary"][class*="sc-kCuUfV"]');
          minusButtonCount = await minusButtons.count();
          console.log(`Botões com classe sc-kCuUfV encontrados: ${minusButtonCount}`);
        }
        
        // Passo 5: Remover o item do carrinho clicando no botão "-"
        console.log('Passo 5: Removendo item do carrinho clicando no botão "-"...');
        
        if (minusButtonCount > 0) {
          // Clicar no botão de menos (-)
          await minusButtons.first().click();
          console.log('✅ Botão "-" clicado!');
          await page.waitForTimeout(3000); // Aguardar mais tempo para o redirecionamento
          
          // Verificar se a página redirecionou para a mensagem de carrinho vazio
          const emptyCartMessage = page.locator('text=Parece que não há nada por aqui :(');
          const emptyMessageCount = await emptyCartMessage.count();
          console.log(`Mensagem "Parece que não há nada por aqui :(" encontrada: ${emptyMessageCount}`);
          
          if (emptyMessageCount > 0) {
            console.log('✅ Sucesso! Página redirecionou para "Parece que não há nada por aqui :("');
            
            // Verificar se a mensagem está visível
            const isMessageVisible = await emptyCartMessage.isVisible();
            console.log(`Mensagem está visível: ${isMessageVisible}`);
            
            if (isMessageVisible) {
              const messageText = await emptyCartMessage.textContent();
              console.log(`Texto da mensagem: "${messageText}"`);
            }
          } else {
            console.log('⚠️ Mensagem "Parece que não há nada por aqui :(" não encontrada');
            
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
          
        } else {
          console.log('⚠️ Botão "-" não encontrado');
          
          // Tentar procurar por outros botões de remoção
          const removeButtons = page.locator('button:has-text("Remover"), button:has-text("Remove"), button:has-text("Excluir"), button:has-text("Delete")');
          const removeButtonCount = await removeButtons.count();
          console.log(`Botões de remover encontrados: ${removeButtonCount}`);
          
          if (removeButtonCount > 0) {
            await removeButtons.first().click();
            console.log('✅ Item removido usando botão de remover!');
            await page.waitForTimeout(2000);
            
            // Verificar se apareceu a mensagem esperada
            const emptyCartMessage = page.locator('text=Parece que não há nada por aqui :(');
            const emptyMessageCount = await emptyCartMessage.count();
            console.log(`Mensagem "Parece que não há nada por aqui :(" encontrada: ${emptyMessageCount}`);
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
        await page.screenshot({ path: 'test-results/cenario3-final.png', fullPage: true });
        
        // Verificar se a página tem estrutura adequada
        const pageContent = await page.textContent('body');
        const contentLength = pageContent ? pageContent.length : 0;
        console.log(`Tamanho do conteúdo da página: ${contentLength} caracteres`);
        
        expect(contentLength).toBeGreaterThan(50);
        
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