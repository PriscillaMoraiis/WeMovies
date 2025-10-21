import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/HomePage';
import { CartPage } from '../../src/pages/CartPage';
import { OrderConfirmationPage } from '../../src/pages/OrderConfirmationPage';

test.describe('WeMovies - Testes com Page Objects', () => {
  let homePage: HomePage;
  let cartPage: CartPage;
  let orderConfirmationPage: OrderConfirmationPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    cartPage = new CartPage(page);
    orderConfirmationPage = new OrderConfirmationPage(page);
  });

  test('deve navegar entre páginas usando Page Objects', async () => {
    // Navegar para a página home
    await homePage.navigateToHome();
    await homePage.waitForMoviesToLoad();
    
    // Verificar se há filmes na página
    const movieCount = await homePage.getMovieCount();
    expect(movieCount).toBeGreaterThan(0);
    
    // Adicionar um filme ao carrinho
    await homePage.addMovieToCartByIndex(0);
    
    // Verificar se o contador foi atualizado
    const cartItemCount = await homePage.getCartItemCount();
    expect(cartItemCount).toBe(1);
    
    // Navegar para o carrinho
    await homePage.clickCartIcon();
    
    // Verificar se chegou na página do carrinho
    await expect(cartPage.page).toHaveURL(/cart/);
    
    // Verificar se o item está no carrinho
    const cartItemsCount = await cartPage.getCartItemCount();
    expect(cartItemsCount).toBe(1);
  });

  test('deve realizar fluxo completo usando Page Objects', async () => {
    // Passo 1: Navegar para home e adicionar filmes
    await homePage.navigateToHome();
    await homePage.waitForMoviesToLoad();
    
    // Adicionar dois filmes ao carrinho
    await homePage.addMovieToCartByIndex(0);
    await homePage.addMovieToCartByIndex(1);
    
    // Verificar contador
    let cartItemCount = await homePage.getCartItemCount();
    expect(cartItemCount).toBe(2);
    
    // Passo 2: Navegar para o carrinho
    await homePage.clickCartIcon();
    
    // Verificar se os itens estão no carrinho
    cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).toBe(2);
    
    // Passo 3: Aumentar quantidade de um item
    await cartPage.increaseItemQuantityByIndex(0);
    
    // Verificar se a quantidade foi aumentada
    const quantity = await cartPage.getItemQuantityByIndex(0);
    expect(quantity).toBe(2);
    
    // Passo 4: Proceder para checkout
    await cartPage.clickCheckoutButton();
    
    // Verificar se chegou na página de confirmação
    await orderConfirmationPage.waitForOrderConfirmationToLoad();
    
    // Verificar se a página de confirmação está sendo exibida
    const isOrderPageDisplayed = await orderConfirmationPage.isOrderConfirmationPageDisplayed();
    expect(isOrderPageDisplayed).toBe(true);
  });

  test('deve usar utilitários dos Page Objects', async () => {
    // Testar métodos utilitários da HomePage
    await homePage.navigateToHome();
    await homePage.waitForMoviesToLoad();
    
    // Verificar se há filmes
    const hasMovies = await homePage.hasMovies();
    expect(hasMovies).toBe(true);
    
    // Obter informações dos filmes
    const moviesInfo = await homePage.getAllMoviesInfo();
    expect(moviesInfo.length).toBeGreaterThan(0);
    
    // Verificar se cada filme tem título e preço
    for (const movie of moviesInfo) {
      expect(movie.title).toBeTruthy();
      expect(movie.price).toMatch(/R\$\s*\d+,\d{2}/);
    }
  });

  test('deve testar responsividade com Page Objects', async ({ page }) => {
    // Teste em desktop
    await page.setViewportSize({ width: 1920, height: 1080 });
    await homePage.navigateToHome();
    await homePage.waitForMoviesToLoad();
    
    let movieCount = await homePage.getMovieCount();
    expect(movieCount).toBeGreaterThan(0);
    
    // Teste em tablet
    await page.setViewportSize({ width: 768, height: 1024 });
    await homePage.navigateToHome();
    await homePage.waitForMoviesToLoad();
    
    movieCount = await homePage.getMovieCount();
    expect(movieCount).toBeGreaterThan(0);
    
    // Teste em mobile
    await page.setViewportSize({ width: 375, height: 667 });
    await homePage.navigateToHome();
    await homePage.waitForMoviesToLoad();
    
    movieCount = await homePage.getMovieCount();
    expect(movieCount).toBeGreaterThan(0);
  });
});
