import { Page, Locator } from '@playwright/test';

/**
 * Custom Commands para ações repetitivas nos testes WeMovies
 * Centraliza lógica duplicada e melhora manutenibilidade
 */
export class CustomCommands {
  constructor(private page: Page) {}

  /**
   * Navega para a página home do WeMovies
   */
  async navigateToHome(): Promise<void> {
    console.log('Passo 1: Acessando a home...');
    await this.page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    await this.page.waitForLoadState('domcontentloaded');
    
    // Verificar se a página home carregou corretamente
    const title = await this.page.title();
    console.log(`Título da página: ${title}`);
    
    // Aguardar carregamento dos elementos
    await this.page.waitForTimeout(3000);
    
    // Verificar se há elementos na página
    const body = this.page.locator('body');
    await body.waitFor({ state: 'visible' });
  }

  /**
   * Adiciona item ao carrinho pelo índice
   */
  async addItemToCartByIndex(index: number): Promise<boolean> {
    console.log(`Passo 2: Procurando elementos para adicionar ao carrinho...`);
    
    // Procurar por botões de adicionar ao carrinho
    const addToCartButtons = this.page.locator('button:has-text("Adicionar"), button:has-text("Add"), button:has-text("Comprar"), button:has-text("Buy")');
    const addButtonCount = await addToCartButtons.count();
    console.log(`Botões de adicionar encontrados: ${addButtonCount}`);
    
    if (addButtonCount > index) {
      await addToCartButtons.nth(index).click();
      console.log(`Item ${index + 1} adicionado ao carrinho!`);
      await this.page.waitForTimeout(1000);
      return true;
    }
    
    console.log('⚠️ Botões de adicionar ao carrinho não encontrados');
    return false;
  }

  /**
   * Navega para o carrinho
   */
  async navigateToCart(): Promise<boolean> {
    console.log('Passo 3: Procurando carrinho...');
    
    // Procurar por ícone ou link do carrinho
    const cartElements = this.page.locator('[href*="cart"], [href*="carrinho"], button:has-text("Carrinho"), button:has-text("Cart"), [class*="cart"], [id*="cart"]');
    const cartCount = await cartElements.count();
    console.log(`Elementos de carrinho encontrados: ${cartCount}`);
    
    if (cartCount > 0) {
      await cartElements.first().click();
      console.log('Navegando para o carrinho...');
      await this.page.waitForTimeout(2000);
      
      const currentUrl = this.page.url();
      console.log(`URL atual: ${currentUrl}`);
      return true;
    }
    
    console.log('⚠️ Elemento de carrinho não encontrado');
    return false;
  }

  /**
   * Finaliza a compra (checkout)
   */
  async proceedToCheckout(): Promise<boolean> {
    console.log('Passo 4: Procurando botão de checkout...');
    
    // Procurar por botão de checkout/finalizar compra
    const checkoutButtons = this.page.locator('button:has-text("Checkout"), button:has-text("Finalizar"), button:has-text("Comprar"), button:has-text("Buy"), button:has-text("Pagar")');
    const checkoutCount = await checkoutButtons.count();
    console.log(`Botões de checkout encontrados: ${checkoutCount}`);
    
    if (checkoutCount > 0) {
      await checkoutButtons.first().click();
      console.log('Finalizando compra...');
      await this.page.waitForTimeout(3000);
      
      const finalUrl = this.page.url();
      console.log(`URL final: ${finalUrl}`);
      return true;
    }
    
    console.log('⚠️ Botão de checkout não encontrado');
    return false;
  }

  /**
   * Verifica se a compra foi realizada com sucesso
   */
  async verifyPurchaseSuccess(): Promise<boolean> {
    // Verificar se há mensagem de sucesso
    const successElements = this.page.locator('text=sucesso, text=success, text=confirmado, text=pedido, text=order');
    const successCount = await successElements.count();
    console.log(`Elementos de sucesso encontrados: ${successCount}`);
    
    if (successCount > 0) {
      console.log('✅ Compra realizada com sucesso!');
      const successText = await successElements.first().textContent();
      console.log(`Mensagem: ${successText}`);
      return true;
    }
    
    console.log('⚠️ Página de confirmação pode não ter elementos de sucesso visíveis');
    return false;
  }

  /**
   * Remove item do carrinho clicando no botão "-"
   */
  async removeItemFromCart(): Promise<boolean> {
    console.log('Passo 5: Removendo item do carrinho clicando no botão "-"...');
    
    // Verificar se há botões de remover (especificamente o botão com SVG de menos)
    let minusButtons = this.page.locator('button[color="primary"][class*="sc-kCuUfV"] svg path[d*="M4.5 8.1v1.8h9V8.1h-9Z"]');
    let minusButtonCount = await minusButtons.count();
    console.log(`Botões de menos (-) encontrados pelo SVG path: ${minusButtonCount}`);
    
    // Se não encontrar pelo SVG path, tentar pelo botão diretamente
    if (minusButtonCount === 0) {
      minusButtons = this.page.locator('button[color="primary"][class*="sc-kCuUfV"]');
      minusButtonCount = await minusButtons.count();
      console.log(`Botões com classe sc-kCuUfV encontrados: ${minusButtonCount}`);
    }
    
    if (minusButtonCount > 0) {
      await minusButtons.first().click();
      console.log('✅ Botão "-" clicado!');
      await this.page.waitForTimeout(3000);
      return true;
    }
    
    console.log('⚠️ Botão "-" não encontrado');
    return false;
  }

  /**
   * Verifica se o carrinho está vazio
   */
  async verifyEmptyCart(): Promise<boolean> {
    const emptyCartMessage = this.page.locator('text=Parece que não há nada por aqui :(');
    const emptyMessageCount = await emptyCartMessage.count();
    console.log(`Mensagem "Parece que não há nada por aqui :(" encontrada: ${emptyMessageCount}`);
    
    if (emptyMessageCount > 0) {
      console.log('✅ Sucesso! Página redirecionou para "Parece que não há nada por aqui :("');
      
      const isMessageVisible = await emptyCartMessage.isVisible();
      console.log(`Mensagem está visível: ${isMessageVisible}`);
      
      if (isMessageVisible) {
        const messageText = await emptyCartMessage.textContent();
        console.log(`Texto da mensagem: "${messageText}"`);
      }
      return true;
    }
    
    console.log('⚠️ Mensagem "Parece que não há nada por aqui :(" não encontrada');
    return false;
  }

  /**
   * Tira screenshot com nome personalizado
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `test-results/${name}-final.png`, fullPage: true });
  }
}
