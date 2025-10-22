import { Page, Locator } from '@playwright/test';

export class CustomCommands {
  constructor(private page: Page) {}

  async navigateToHome(): Promise<void> {
    await this.page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(3000);
    const body = this.page.locator('body');
    await body.waitFor({ state: 'visible' });
  }

  async addItemToCartByIndex(index: number): Promise<boolean> {
    const addToCartButtons = this.page.locator('button:has-text("Adicionar"), button:has-text("Add"), button:has-text("Comprar"), button:has-text("Buy")');
    const addButtonCount = await addToCartButtons.count();
    
    if (addButtonCount > index) {
      await addToCartButtons.nth(index).click();
      await this.page.waitForTimeout(1000);
      return true;
    }
    
    return false;
  }

  async navigateToCart(): Promise<boolean> {
    const cartElements = this.page.locator('[href*="cart"], [href*="carrinho"], button:has-text("Carrinho"), button:has-text("Cart"), [class*="cart"], [id*="cart"]');
    const cartCount = await cartElements.count();
    
    if (cartCount > 0) {
      await cartElements.first().click();
      await this.page.waitForTimeout(2000);
      return true;
    }
    
    return false;
  }

  async proceedToCheckout(): Promise<boolean> {
    const checkoutButtons = this.page.locator('button:has-text("Checkout"), button:has-text("Finalizar"), button:has-text("Comprar"), button:has-text("Buy"), button:has-text("Pagar")');
    const checkoutCount = await checkoutButtons.count();
    
    if (checkoutCount > 0) {
      await checkoutButtons.first().click();
      await this.page.waitForTimeout(3000);
      return true;
    }
    
    return false;
  }

  async verifyPurchaseSuccess(): Promise<boolean> {
    const successElements = this.page.locator('text=sucesso, text=success, text=confirmado, text=pedido, text=order');
    const successCount = await successElements.count();
    
    return successCount > 0;
  }

  async removeItemFromCart(): Promise<boolean> {
    // Verificar se há botões de remover (especificamente o botão com SVG de menos)
    let minusButtons = this.page.locator('button[color="primary"][class*="sc-kCuUfV"] svg path[d*="M4.5 8.1v1.8h9V8.1h-9Z"]');
    let minusButtonCount = await minusButtons.count();
    
    // Se não encontrar pelo SVG path, tentar pelo botão diretamente
    if (minusButtonCount === 0) {
      minusButtons = this.page.locator('button[color="primary"][class*="sc-kCuUfV"]');
      minusButtonCount = await minusButtons.count();
    }
    
    if (minusButtonCount > 0) {
      await minusButtons.first().click();
      await this.page.waitForTimeout(3000);
      return true;
    }
    
    return false;
  }

  async verifyEmptyCart(): Promise<boolean> {
    const emptyCartMessage = this.page.locator('text=Parece que não há nada por aqui :(');
    const emptyMessageCount = await emptyCartMessage.count();
    
    return emptyMessageCount > 0;
  }

  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `test-results/${name}-final.png`, fullPage: true });
  }
}
