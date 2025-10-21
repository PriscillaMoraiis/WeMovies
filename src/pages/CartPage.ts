import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object Model para a página do Carrinho do WeMovies
 * Contém todos os elementos e métodos relacionados ao carrinho de compras
 */
export class CartPage extends BasePage {
  // Seletores dos elementos da página
  private readonly cartItems: Locator;
  private readonly itemTitle: Locator;
  private readonly itemPrice: Locator;
  private readonly itemQuantity: Locator;
  private readonly increaseQuantityButton: Locator;
  private readonly decreaseQuantityButton: Locator;
  private readonly removeItemButton: Locator;
  private readonly totalPrice: Locator;
  private readonly subtotalPrice: Locator;
  private readonly checkoutButton: Locator;
  private readonly continueShoppingButton: Locator;
  private readonly emptyCartMessage: Locator;
  private readonly loadingSpinner: Locator;

  constructor(page: Page) {
    super(page);
    
    // Inicializa os locators
    this.cartItems = page.locator('[data-testid="cart-item"]');
    this.itemTitle = page.locator('[data-testid="item-title"]');
    this.itemPrice = page.locator('[data-testid="item-price"]');
    this.itemQuantity = page.locator('[data-testid="item-quantity"]');
    this.increaseQuantityButton = page.locator('[data-testid="increase-quantity"]');
    this.decreaseQuantityButton = page.locator('[data-testid="decrease-quantity"]');
    this.removeItemButton = page.locator('[data-testid="remove-item"]');
    this.totalPrice = page.locator('[data-testid="total-price"]');
    this.subtotalPrice = page.locator('[data-testid="subtotal-price"]');
    this.checkoutButton = page.locator('[data-testid="checkout-button"]');
    this.continueShoppingButton = page.locator('[data-testid="continue-shopping-button"]');
    this.emptyCartMessage = page.locator('[data-testid="empty-cart-message"]');
    this.loadingSpinner = page.locator('[data-testid="loading-spinner"]');
  }

  /**
   * Navega para a página do carrinho
   */
  async navigateToCart(): Promise<void> {
    await this.navigateTo('/cart');
    await this.waitForPageLoad();
  }

  /**
   * Aguarda os itens do carrinho carregarem
   */
  async waitForCartToLoad(): Promise<void> {
    await this.waitForElementToBeHidden(this.loadingSpinner);
  }

  /**
   * Obtém o número de itens no carrinho
   */
  async getCartItemCount(): Promise<number> {
    await this.waitForCartToLoad();
    return await this.cartItems.count();
  }

  /**
   * Obtém o título de um item específico pelo índice
   */
  async getItemTitleByIndex(index: number): Promise<string> {
    const cartItem = this.cartItems.nth(index);
    const titleElement = cartItem.locator('[data-testid="item-title"]');
    return await this.getElementText(titleElement);
  }

  /**
   * Obtém o preço de um item específico pelo índice
   */
  async getItemPriceByIndex(index: number): Promise<string> {
    const cartItem = this.cartItems.nth(index);
    const priceElement = cartItem.locator('[data-testid="item-price"]');
    return await this.getElementText(priceElement);
  }

  /**
   * Obtém a quantidade de um item específico pelo índice
   */
  async getItemQuantityByIndex(index: number): Promise<number> {
    const cartItem = this.cartItems.nth(index);
    const quantityElement = cartItem.locator('[data-testid="item-quantity"]');
    const quantityText = await this.getElementText(quantityElement);
    return parseInt(quantityText) || 0;
  }

  /**
   * Aumenta a quantidade de um item pelo índice
   */
  async increaseItemQuantityByIndex(index: number): Promise<void> {
    const cartItem = this.cartItems.nth(index);
    const increaseButton = cartItem.locator('[data-testid="increase-quantity"]');
    await increaseButton.click();
    await this.waitForCartToLoad();
  }

  /**
   * Diminui a quantidade de um item pelo índice
   */
  async decreaseItemQuantityByIndex(index: number): Promise<void> {
    const cartItem = this.cartItems.nth(index);
    const decreaseButton = cartItem.locator('[data-testid="decrease-quantity"]');
    await decreaseButton.click();
    await this.waitForCartToLoad();
  }

  /**
   * Remove um item do carrinho pelo índice
   */
  async removeItemByIndex(index: number): Promise<void> {
    const cartItem = this.cartItems.nth(index);
    const removeButton = cartItem.locator('[data-testid="remove-item"]');
    await removeButton.click();
    await this.waitForCartToLoad();
  }

  /**
   * Remove um item do carrinho pelo título
   */
  async removeItemByTitle(title: string): Promise<void> {
    const cartItem = this.cartItems.filter({ hasText: title });
    const removeButton = cartItem.locator('[data-testid="remove-item"]');
    await removeButton.click();
    await this.waitForCartToLoad();
  }

  /**
   * Obtém o preço total do carrinho
   */
  async getTotalPrice(): Promise<string> {
    return await this.getElementText(this.totalPrice);
  }

  /**
   * Obtém o preço subtotal do carrinho
   */
  async getSubtotalPrice(): Promise<string> {
    return await this.getElementText(this.subtotalPrice);
  }

  /**
   * Clica no botão de checkout
   */
  async clickCheckoutButton(): Promise<void> {
    await this.checkoutButton.click();
  }

  /**
   * Clica no botão de continuar comprando
   */
  async clickContinueShoppingButton(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  /**
   * Verifica se o carrinho está vazio
   */
  async isCartEmpty(): Promise<boolean> {
    return await this.isElementVisible(this.emptyCartMessage);
  }

  /**
   * Verifica se um item específico está no carrinho
   */
  async isItemInCart(itemTitle: string): Promise<boolean> {
    const cartItem = this.cartItems.filter({ hasText: itemTitle });
    return await this.isElementVisible(cartItem);
  }

  /**
   * Obtém informações de todos os itens no carrinho
   */
  async getAllCartItemsInfo(): Promise<Array<{ title: string; price: string; quantity: number }>> {
    const itemsInfo: Array<{ title: string; price: string; quantity: number }> = [];
    const count = await this.getCartItemCount();
    
    for (let i = 0; i < count; i++) {
      const title = await this.getItemTitleByIndex(i);
      const price = await this.getItemPriceByIndex(i);
      const quantity = await this.getItemQuantityByIndex(i);
      itemsInfo.push({ title, price, quantity });
    }
    
    return itemsInfo;
  }

  /**
   * Calcula o preço total esperado baseado nos itens
   */
  async calculateExpectedTotal(): Promise<number> {
    const itemsInfo = await this.getAllCartItemsInfo();
    let total = 0;
    
    for (const item of itemsInfo) {
      const price = parseFloat(item.price.replace('R$', '').replace(',', '.').trim());
      total += price * item.quantity;
    }
    
    return total;
  }

  /**
   * Verifica se o preço total está correto
   */
  async isTotalPriceCorrect(): Promise<boolean> {
    const expectedTotal = await this.calculateExpectedTotal();
    const actualTotalText = await this.getTotalPrice();
    const actualTotal = parseFloat(actualTotalText.replace('R$', '').replace(',', '.').trim());
    
    return Math.abs(expectedTotal - actualTotal) < 0.01; // Tolerância para arredondamentos
  }
}
