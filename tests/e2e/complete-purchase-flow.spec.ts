import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/HomePage';
import { CartPage } from '../../src/pages/CartPage';
import { OrderConfirmationPage } from '../../src/pages/OrderConfirmationPage';
import { testData } from '../../src/fixtures/testData';

/**
 * Teste E2E: Fluxo Completo de Compra
 * Cenário: Realizar uma compra completa do início ao fim
 */
test.describe('Fluxo Completo de Compra', () => {
  let homePage: HomePage;
  let cartPage: CartPage;
  let orderConfirmationPage: OrderConfirmationPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    cartPage = new CartPage(page);
    orderConfirmationPage = new OrderConfirmationPage(page);
    await homePage.navigateToHome();
    await homePage.waitForMoviesToLoad();
  });

  test('Deve realizar compra completa com um item @smoke', async () => {
    // Passo 1: Adiciona um filme ao carrinho
    const movieTitle = await homePage.getMovieTitleByIndex(0);
    const moviePrice = await homePage.getMoviePriceByIndex(0);
    
    await homePage.addMovieToCartByIndex(0);
    
    // Verifica se o item foi adicionado ao carrinho
    const cartItemCount = await homePage.getCartItemCount();
    expect(cartItemCount).toBe(1);
    
    // Passo 2: Navega para o carrinho
    await homePage.clickCartIcon();
    await expect(cartPage.page).toHaveURL(testData.urls.cart);
    
    // Verifica se o item está no carrinho
    const cartItemTitle = await cartPage.getItemTitleByIndex(0);
    const cartItemPrice = await cartPage.getItemPriceByIndex(0);
    const cartItemQuantity = await cartPage.getItemQuantityByIndex(0);
    
    expect(cartItemTitle).toBe(movieTitle);
    expect(cartItemPrice).toBe(moviePrice);
    expect(cartItemQuantity).toBe(1);
    
    // Passo 3: Verifica o total do carrinho
    const totalPrice = await cartPage.getTotalPrice();
    expect(totalPrice).toMatch(/R\$\s*\d+,\d{2}/);
    
    // Passo 4: Procede para o checkout
    await cartPage.clickCheckoutButton();
    
    // Passo 5: Verifica se chegou na página de confirmação
    await expect(orderConfirmationPage.page).toHaveURL(testData.urls.orderConfirmation);
    await orderConfirmationPage.waitForOrderConfirmationToLoad();
    
    // Passo 6: Verifica se a página de confirmação está sendo exibida
    const isOrderPageDisplayed = await orderConfirmationPage.isOrderConfirmationPageDisplayed();
    expect(isOrderPageDisplayed).toBe(true);
    
    // Passo 7: Verifica a mensagem de sucesso
    const successMessage = await orderConfirmationPage.getSuccessMessage();
    expect(successMessage).toContain('sucesso');
    
    // Passo 8: Verifica o número do pedido
    const orderNumber = await orderConfirmationPage.getOrderNumber();
    expect(orderNumber).toBeTruthy();
    const isOrderNumberValid = await orderConfirmationPage.isOrderNumberValid();
    expect(isOrderNumberValid).toBe(true);
    
    // Passo 9: Verifica a data do pedido
    const orderDate = await orderConfirmationPage.getOrderDate();
    expect(orderDate).toBeTruthy();
    const isOrderDateValid = await orderConfirmationPage.isOrderDateValid();
    expect(isOrderDateValid).toBe(true);
    
    // Passo 10: Verifica o total do pedido
    const orderTotal = await orderConfirmationPage.getOrderTotal();
    expect(orderTotal).toBe(totalPrice);
    
    // Passo 11: Verifica se o item comprado está na lista
    const isItemInPurchasedList = await orderConfirmationPage.isItemInPurchasedList(movieTitle);
    expect(isItemInPurchasedList).toBe(true);
    
    // Passo 12: Verifica informações do item comprado
    const purchasedItemsInfo = await orderConfirmationPage.getAllPurchasedItemsInfo();
    expect(purchasedItemsInfo.length).toBe(1);
    expect(purchasedItemsInfo[0].title).toBe(movieTitle);
    expect(purchasedItemsInfo[0].price).toBe(moviePrice);
    expect(purchasedItemsInfo[0].quantity).toBe(1);
  });

  test('Deve realizar compra completa com múltiplos itens', async () => {
    // Passo 1: Adiciona múltiplos filmes ao carrinho
    const firstMovieTitle = await homePage.getMovieTitleByIndex(0);
    const secondMovieTitle = await homePage.getMovieTitleByIndex(1);
    
    await homePage.addMovieToCartByIndex(0);
    await homePage.addMovieToCartByIndex(1);
    
    // Verifica se os itens foram adicionados ao carrinho
    const cartItemCount = await homePage.getCartItemCount();
    expect(cartItemCount).toBe(2);
    
    // Passo 2: Navega para o carrinho
    await homePage.clickCartIcon();
    
    // Passo 3: Aumenta quantidade de um item
    await cartPage.increaseItemQuantityByIndex(0);
    
    // Verifica se a quantidade foi aumentada
    const quantity = await cartPage.getItemQuantityByIndex(0);
    expect(quantity).toBe(2);
    
    // Passo 4: Verifica o total do carrinho
    const totalPrice = await cartPage.getTotalPrice();
    expect(totalPrice).toMatch(/R\$\s*\d+,\d{2}/);
    
    // Passo 5: Procede para o checkout
    await cartPage.clickCheckoutButton();
    
    // Passo 6: Verifica se chegou na página de confirmação
    await orderConfirmationPage.waitForOrderConfirmationToLoad();
    
    // Passo 7: Verifica se todos os itens estão na confirmação
    const purchasedItemsCount = await orderConfirmationPage.getPurchasedItemsCount();
    expect(purchasedItemsCount).toBe(2);
    
    // Passo 8: Verifica se o primeiro item tem quantidade 2
    const firstPurchasedItemQuantity = await orderConfirmationPage.getPurchasedItemQuantityByIndex(0);
    expect(firstPurchasedItemQuantity).toBe(2);
    
    // Passo 9: Verifica se o segundo item tem quantidade 1
    const secondPurchasedItemQuantity = await orderConfirmationPage.getPurchasedItemQuantityByIndex(1);
    expect(secondPurchasedItemQuantity).toBe(1);
    
    // Passo 10: Verifica se o total está correto
    const isOrderTotalCorrect = await orderConfirmationPage.isOrderTotalCorrect();
    expect(isOrderTotalCorrect).toBe(true);
  });

  test('Deve permitir continuar comprando após confirmação', async () => {
    // Realiza uma compra simples
    await homePage.addMovieToCartByIndex(0);
    await homePage.clickCartIcon();
    await cartPage.clickCheckoutButton();
    await orderConfirmationPage.waitForOrderConfirmationToLoad();
    
    // Clica em continuar comprando
    await orderConfirmationPage.clickContinueShoppingButton();
    
    // Verifica se voltou para a página home
    await expect(homePage.page).toHaveURL(testData.urls.home);
    
    // Verifica se os filmes ainda estão carregados
    await homePage.waitForMoviesToLoad();
    const movieCount = await homePage.getMovieCount();
    expect(movieCount).toBeGreaterThan(0);
  });

  test('Deve manter dados do pedido após recarregar a página', async () => {
    // Realiza uma compra
    await homePage.addMovieToCartByIndex(0);
    await homePage.clickCartIcon();
    await cartPage.clickCheckoutButton();
    await orderConfirmationPage.waitForOrderConfirmationToLoad();
    
    // Obtém informações do pedido
    const orderNumber = await orderConfirmationPage.getOrderNumber();
    const orderDate = await orderConfirmationPage.getOrderDate();
    const orderTotal = await orderConfirmationPage.getOrderTotal();
    
    // Recarrega a página
    await orderConfirmationPage.page.reload();
    await orderConfirmationPage.waitForOrderConfirmationToLoad();
    
    // Verifica se as informações do pedido foram mantidas
    const reloadedOrderNumber = await orderConfirmationPage.getOrderNumber();
    const reloadedOrderDate = await orderConfirmationPage.getOrderDate();
    const reloadedOrderTotal = await orderConfirmationPage.getOrderTotal();
    
    expect(reloadedOrderNumber).toBe(orderNumber);
    expect(reloadedOrderDate).toBe(orderDate);
    expect(reloadedOrderTotal).toBe(orderTotal);
  });

  test('Deve exibir informações corretas do pedido em diferentes resoluções', async ({ page }) => {
    // Realiza uma compra
    await homePage.addMovieToCartByIndex(0);
    await homePage.clickCartIcon();
    await cartPage.clickCheckoutButton();
    await orderConfirmationPage.waitForOrderConfirmationToLoad();
    
    // Testa em resolução desktop
    await page.setViewportSize({ width: 1920, height: 1080 });
    const desktopOrderNumber = await orderConfirmationPage.getOrderNumber();
    expect(desktopOrderNumber).toBeTruthy();
    
    // Testa em resolução tablet
    await page.setViewportSize({ width: 768, height: 1024 });
    const tabletOrderNumber = await orderConfirmationPage.getOrderNumber();
    expect(tabletOrderNumber).toBeTruthy();
    
    // Testa em resolução mobile
    await page.setViewportSize({ width: 375, height: 667 });
    const mobileOrderNumber = await orderConfirmationPage.getOrderNumber();
    expect(mobileOrderNumber).toBeTruthy();
    
    // Verifica se o número do pedido é o mesmo em todas as resoluções
    expect(desktopOrderNumber).toBe(tabletOrderNumber);
    expect(tabletOrderNumber).toBe(mobileOrderNumber);
  });
});
