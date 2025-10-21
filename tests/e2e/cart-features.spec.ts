import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/HomePage';
import { CartPage } from '../../src/pages/CartPage';
import { testData } from '../../src/fixtures/testData';

/**
 * Teste E2E: Funcionalidades do Carrinho
 * Cenário: Adicionar, remover e modificar itens no carrinho
 */
test.describe('Funcionalidades do Carrinho', () => {
  let homePage: HomePage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    cartPage = new CartPage(page);
    await homePage.navigateToHome();
    await homePage.waitForMoviesToLoad();
  });

  test('Deve adicionar filme ao carrinho e atualizar contador @smoke', async () => {
    // Adiciona o primeiro filme ao carrinho
    await homePage.addMovieToCartByIndex(0);
    
    // Verifica se o contador do carrinho foi atualizado
    const cartItemCount = await homePage.getCartItemCount();
    expect(cartItemCount).toBe(1);
    
    // Adiciona outro filme ao carrinho
    await homePage.addMovieToCartByIndex(1);
    
    // Verifica se o contador foi atualizado novamente
    const updatedCartItemCount = await homePage.getCartItemCount();
    expect(updatedCartItemCount).toBe(2);
  });

  test('Deve navegar para o carrinho e exibir itens adicionados', async () => {
    // Adiciona alguns filmes ao carrinho
    await homePage.addMovieToCartByIndex(0);
    await homePage.addMovieToCartByIndex(1);
    
    // Navega para o carrinho
    await homePage.clickCartIcon();
    
    // Verifica se está na página do carrinho
    await expect(cartPage.page).toHaveURL(testData.urls.cart);
    
    // Verifica se os itens estão no carrinho
    const cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).toBe(2);
    
    // Verifica se os itens têm as informações corretas
    const cartItemsInfo = await cartPage.getAllCartItemsInfo();
    expect(cartItemsInfo.length).toBe(2);
    
    for (const item of cartItemsInfo) {
      expect(item.title).toBeTruthy();
      expect(item.price).toMatch(/R\$\s*\d+,\d{2}/);
      expect(item.quantity).toBe(1);
    }
  });

  test('Deve aumentar quantidade de item no carrinho', async () => {
    // Adiciona um filme ao carrinho
    await homePage.addMovieToCartByIndex(0);
    
    // Navega para o carrinho
    await homePage.clickCartIcon();
    
    // Verifica quantidade inicial
    let quantity = await cartPage.getItemQuantityByIndex(0);
    expect(quantity).toBe(1);
    
    // Aumenta a quantidade
    await cartPage.increaseItemQuantityByIndex(0);
    
    // Verifica se a quantidade foi aumentada
    quantity = await cartPage.getItemQuantityByIndex(0);
    expect(quantity).toBe(2);
    
    // Aumenta novamente
    await cartPage.increaseItemQuantityByIndex(0);
    
    // Verifica se a quantidade foi aumentada novamente
    quantity = await cartPage.getItemQuantityByIndex(0);
    expect(quantity).toBe(3);
  });

  test('Deve diminuir quantidade de item no carrinho', async () => {
    // Adiciona um filme ao carrinho
    await homePage.addMovieToCartByIndex(0);
    
    // Navega para o carrinho
    await homePage.clickCartIcon();
    
    // Aumenta a quantidade para 3
    await cartPage.increaseItemQuantityByIndex(0);
    await cartPage.increaseItemQuantityByIndex(0);
    
    // Verifica quantidade inicial
    let quantity = await cartPage.getItemQuantityByIndex(0);
    expect(quantity).toBe(3);
    
    // Diminui a quantidade
    await cartPage.decreaseItemQuantityByIndex(0);
    
    // Verifica se a quantidade foi diminuída
    quantity = await cartPage.getItemQuantityByIndex(0);
    expect(quantity).toBe(2);
    
    // Diminui novamente
    await cartPage.decreaseItemQuantityByIndex(0);
    
    // Verifica se a quantidade foi diminuída novamente
    quantity = await cartPage.getItemQuantityByIndex(0);
    expect(quantity).toBe(1);
  });

  test('Deve remover item do carrinho', async () => {
    // Adiciona alguns filmes ao carrinho
    await homePage.addMovieToCartByIndex(0);
    await homePage.addMovieToCartByIndex(1);
    
    // Navega para o carrinho
    await homePage.clickCartIcon();
    
    // Verifica quantidade inicial
    let cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).toBe(2);
    
    // Remove o primeiro item
    await cartPage.removeItemByIndex(0);
    
    // Verifica se o item foi removido
    cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).toBe(1);
    
    // Remove o último item
    await cartPage.removeItemByIndex(0);
    
    // Verifica se o carrinho está vazio
    const isCartEmpty = await cartPage.isCartEmpty();
    expect(isCartEmpty).toBe(true);
  });

  test('Deve calcular total do carrinho corretamente', async () => {
    // Adiciona alguns filmes ao carrinho
    await homePage.addMovieToCartByIndex(0);
    await homePage.addMovieToCartByIndex(1);
    
    // Navega para o carrinho
    await homePage.clickCartIcon();
    
    // Obtém o total exibido
    const totalPrice = await cartPage.getTotalPrice();
    expect(totalPrice).toMatch(/R\$\s*\d+,\d{2}/);
    
    // Verifica se o total está correto
    const isTotalCorrect = await cartPage.isTotalPriceCorrect();
    expect(isTotalCorrect).toBe(true);
    
    // Aumenta quantidade de um item
    await cartPage.increaseItemQuantityByIndex(0);
    
    // Verifica se o total foi recalculado
    const newTotalPrice = await cartPage.getTotalPrice();
    expect(newTotalPrice).toMatch(/R\$\s*\d+,\d{2}/);
    
    // Verifica se o novo total está correto
    const isNewTotalCorrect = await cartPage.isTotalPriceCorrect();
    expect(isNewTotalCorrect).toBe(true);
  });

  test('Deve exibir estado vazio quando carrinho está vazio', async () => {
    // Navega diretamente para o carrinho sem adicionar itens
    await cartPage.navigateToCart();
    
    // Verifica se o carrinho está vazio
    const isCartEmpty = await cartPage.isCartEmpty();
    expect(isCartEmpty).toBe(true);
    
    // Verifica se a mensagem de carrinho vazio está sendo exibida
    const emptyCartMessage = await cartPage.getElementText(cartPage['emptyCartMessage']);
    expect(emptyCartMessage).toContain('vazio');
  });

  test('Deve permitir continuar comprando', async () => {
    // Adiciona um filme ao carrinho
    await homePage.addMovieToCartByIndex(0);
    
    // Navega para o carrinho
    await homePage.clickCartIcon();
    
    // Clica em continuar comprando
    await cartPage.clickContinueShoppingButton();
    
    // Verifica se voltou para a página home
    await expect(homePage.page).toHaveURL(testData.urls.home);
    
    // Verifica se os filmes ainda estão carregados
    await homePage.waitForMoviesToLoad();
    const movieCount = await homePage.getMovieCount();
    expect(movieCount).toBeGreaterThan(0);
  });
});
