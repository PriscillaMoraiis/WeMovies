import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object Model para a página de Compra Realizada do WeMovies
 * Contém todos os elementos e métodos relacionados à confirmação de pedido
 */
export class OrderConfirmationPage extends BasePage {
  // Seletores dos elementos da página
  private readonly successMessage: Locator;
  private readonly orderNumber: Locator;
  private readonly orderDate: Locator;
  private readonly orderTotal: Locator;
  private readonly purchasedItems: Locator;
  private readonly itemTitle: Locator;
  private readonly itemPrice: Locator;
  private readonly itemQuantity: Locator;
  private readonly continueShoppingButton: Locator;
  private readonly printOrderButton: Locator;
  private readonly emailOrderButton: Locator;
  private readonly loadingSpinner: Locator;

  constructor(page: Page) {
    super(page);
    
    // Inicializa os locators
    this.successMessage = page.locator('[data-testid="success-message"]');
    this.orderNumber = page.locator('[data-testid="order-number"]');
    this.orderDate = page.locator('[data-testid="order-date"]');
    this.orderTotal = page.locator('[data-testid="order-total"]');
    this.purchasedItems = page.locator('[data-testid="purchased-item"]');
    this.itemTitle = page.locator('[data-testid="item-title"]');
    this.itemPrice = page.locator('[data-testid="item-price"]');
    this.itemQuantity = page.locator('[data-testid="item-quantity"]');
    this.continueShoppingButton = page.locator('[data-testid="continue-shopping-button"]');
    this.printOrderButton = page.locator('[data-testid="print-order-button"]');
    this.emailOrderButton = page.locator('[data-testid="email-order-button"]');
    this.loadingSpinner = page.locator('[data-testid="loading-spinner"]');
  }

  /**
   * Navega para a página de confirmação de pedido
   */
  async navigateToOrderConfirmation(): Promise<void> {
    await this.navigateTo('/order-confirmation');
    await this.waitForPageLoad();
  }

  /**
   * Aguarda a página de confirmação carregar completamente
   */
  async waitForOrderConfirmationToLoad(): Promise<void> {
    await this.waitForElementToBeHidden(this.loadingSpinner);
    await this.waitForElement(this.successMessage);
  }

  /**
   * Obtém a mensagem de sucesso
   */
  async getSuccessMessage(): Promise<string> {
    return await this.getElementText(this.successMessage);
  }

  /**
   * Obtém o número do pedido
   */
  async getOrderNumber(): Promise<string> {
    return await this.getElementText(this.orderNumber);
  }

  /**
   * Obtém a data do pedido
   */
  async getOrderDate(): Promise<string> {
    return await this.getElementText(this.orderDate);
  }

  /**
   * Obtém o valor total do pedido
   */
  async getOrderTotal(): Promise<string> {
    return await this.getElementText(this.orderTotal);
  }

  /**
   * Obtém o número de itens comprados
   */
  async getPurchasedItemsCount(): Promise<number> {
    return await this.purchasedItems.count();
  }

  /**
   * Obtém o título de um item comprado pelo índice
   */
  async getPurchasedItemTitleByIndex(index: number): Promise<string> {
    const purchasedItem = this.purchasedItems.nth(index);
    const titleElement = purchasedItem.locator('[data-testid="item-title"]');
    return await this.getElementText(titleElement);
  }

  /**
   * Obtém o preço de um item comprado pelo índice
   */
  async getPurchasedItemPriceByIndex(index: number): Promise<string> {
    const purchasedItem = this.purchasedItems.nth(index);
    const priceElement = purchasedItem.locator('[data-testid="item-price"]');
    return await this.getElementText(priceElement);
  }

  /**
   * Obtém a quantidade de um item comprado pelo índice
   */
  async getPurchasedItemQuantityByIndex(index: number): Promise<number> {
    const purchasedItem = this.purchasedItems.nth(index);
    const quantityElement = purchasedItem.locator('[data-testid="item-quantity"]');
    const quantityText = await this.getElementText(quantityElement);
    return parseInt(quantityText) || 0;
  }

  /**
   * Clica no botão de continuar comprando
   */
  async clickContinueShoppingButton(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  /**
   * Clica no botão de imprimir pedido
   */
  async clickPrintOrderButton(): Promise<void> {
    await this.printOrderButton.click();
  }

  /**
   * Clica no botão de enviar pedido por email
   */
  async clickEmailOrderButton(): Promise<void> {
    await this.emailOrderButton.click();
  }

  /**
   * Verifica se a página de confirmação está sendo exibida corretamente
   */
  async isOrderConfirmationPageDisplayed(): Promise<boolean> {
    return await this.isElementVisible(this.successMessage) && 
           await this.isElementVisible(this.orderNumber);
  }

  /**
   * Verifica se um item específico está na lista de itens comprados
   */
  async isItemInPurchasedList(itemTitle: string): Promise<boolean> {
    const purchasedItem = this.purchasedItems.filter({ hasText: itemTitle });
    return await this.isElementVisible(purchasedItem);
  }

  /**
   * Obtém informações de todos os itens comprados
   */
  async getAllPurchasedItemsInfo(): Promise<Array<{ title: string; price: string; quantity: number }>> {
    const itemsInfo: Array<{ title: string; price: string; quantity: number }> = [];
    const count = await this.getPurchasedItemsCount();
    
    for (let i = 0; i < count; i++) {
      const title = await this.getPurchasedItemTitleByIndex(i);
      const price = await this.getPurchasedItemPriceByIndex(i);
      const quantity = await this.getPurchasedItemQuantityByIndex(i);
      itemsInfo.push({ title, price, quantity });
    }
    
    return itemsInfo;
  }

  /**
   * Verifica se o número do pedido está no formato correto
   */
  async isOrderNumberValid(): Promise<boolean> {
    const orderNumber = await this.getOrderNumber();
    // Verifica se o número do pedido contém apenas números e tem pelo menos 6 dígitos
    return /^\d{6,}$/.test(orderNumber);
  }

  /**
   * Verifica se a data do pedido está no formato correto
   */
  async isOrderDateValid(): Promise<boolean> {
    const orderDate = await this.getOrderDate();
    // Verifica se a data está no formato DD/MM/YYYY
    return /^\d{2}\/\d{2}\/\d{4}$/.test(orderDate);
  }

  /**
   * Calcula o total esperado baseado nos itens comprados
   */
  async calculateExpectedOrderTotal(): Promise<number> {
    const itemsInfo = await this.getAllPurchasedItemsInfo();
    let total = 0;
    
    for (const item of itemsInfo) {
      const price = parseFloat(item.price.replace('R$', '').replace(',', '.').trim());
      total += price * item.quantity;
    }
    
    return total;
  }

  /**
   * Verifica se o total do pedido está correto
   */
  async isOrderTotalCorrect(): Promise<boolean> {
    const expectedTotal = await this.calculateExpectedOrderTotal();
    const actualTotalText = await this.getOrderTotal();
    const actualTotal = parseFloat(actualTotalText.replace('R$', '').replace(',', '.').trim());
    
    return Math.abs(expectedTotal - actualTotal) < 0.01; // Tolerância para arredondamentos
  }
}
