import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Page Object Model para a página Home do WeMovies
 * Contém todos os elementos e métodos relacionados à listagem de filmes
 */
export class HomePage extends BasePage {
  // Seletores dos elementos da página
  private readonly movieCards: Locator;
  private readonly movieTitle: Locator;
  private readonly moviePrice: Locator;
  private readonly addToCartButton: Locator;
  private readonly cartIcon: Locator;
  private readonly cartCounter: Locator;
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;
  private readonly loadingSpinner: Locator;
  private readonly emptyState: Locator;

  constructor(page: Page) {
    super(page);
    
    // Inicializa os locators
    this.movieCards = page.locator('[data-testid="movie-card"]');
    this.movieTitle = page.locator('[data-testid="movie-title"]');
    this.moviePrice = page.locator('[data-testid="movie-price"]');
    this.addToCartButton = page.locator('[data-testid="add-to-cart-button"]');
    this.cartIcon = page.locator('[data-testid="cart-icon"]');
    this.cartCounter = page.locator('[data-testid="cart-counter"]');
    this.searchInput = page.locator('[data-testid="search-input"]');
    this.searchButton = page.locator('[data-testid="search-button"]');
    this.loadingSpinner = page.locator('[data-testid="loading-spinner"]');
    this.emptyState = page.locator('[data-testid="empty-state"]');
  }

  /**
   * Navega para a página home
   */
  async navigateToHome(): Promise<void> {
    await this.navigateTo('/');
    await this.waitForPageLoad();
  }

  /**
   * Aguarda a página carregar completamente
   */
  async waitForMoviesToLoad(): Promise<void> {
    await this.waitForElement(this.movieCards.first());
  }

  /**
   * Obtém o número total de filmes na página
   */
  async getMovieCount(): Promise<number> {
    await this.waitForMoviesToLoad();
    return await this.movieCards.count();
  }

  /**
   * Obtém o título de um filme específico pelo índice
   */
  async getMovieTitleByIndex(index: number): Promise<string> {
    const movieCard = this.movieCards.nth(index);
    const titleElement = movieCard.locator('[data-testid="movie-title"]');
    return await this.getElementText(titleElement);
  }

  /**
   * Obtém o preço de um filme específico pelo índice
   */
  async getMoviePriceByIndex(index: number): Promise<string> {
    const movieCard = this.movieCards.nth(index);
    const priceElement = movieCard.locator('[data-testid="movie-price"]');
    return await this.getElementText(priceElement);
  }

  /**
   * Adiciona um filme ao carrinho pelo índice
   */
  async addMovieToCartByIndex(index: number): Promise<void> {
    const movieCard = this.movieCards.nth(index);
    const addButton = movieCard.locator('[data-testid="add-to-cart-button"]');
    await addButton.click();
  }

  /**
   * Adiciona um filme ao carrinho pelo título
   */
  async addMovieToCartByTitle(title: string): Promise<void> {
    const movieCard = this.movieCards.filter({ hasText: title });
    const addButton = movieCard.locator('[data-testid="add-to-cart-button"]');
    await addButton.click();
  }

  /**
   * Clica no ícone do carrinho
   */
  async clickCartIcon(): Promise<void> {
    await this.cartIcon.click();
  }

  /**
   * Obtém o número de itens no carrinho
   */
  async getCartItemCount(): Promise<number> {
    const counterText = await this.getElementText(this.cartCounter);
    return parseInt(counterText) || 0;
  }

  /**
   * Pesquisa por um filme
   */
  async searchForMovie(searchTerm: string): Promise<void> {
    await this.fillInput(this.searchInput, searchTerm);
    await this.searchButton.click();
    await this.waitForMoviesToLoad();
  }

  /**
   * Verifica se há filmes na página
   */
  async hasMovies(): Promise<boolean> {
    return await this.isElementVisible(this.movieCards.first());
  }

  /**
   * Verifica se o estado vazio está sendo exibido
   */
  async isEmptyStateVisible(): Promise<boolean> {
    return await this.isElementVisible(this.emptyState);
  }

  /**
   * Aguarda o spinner de carregamento desaparecer
   */
  async waitForLoadingToComplete(): Promise<void> {
    await this.waitForElementToBeHidden(this.loadingSpinner);
  }

  /**
   * Obtém informações de todos os filmes visíveis
   */
  async getAllMoviesInfo(): Promise<Array<{ title: string; price: string }>> {
    const moviesInfo: Array<{ title: string; price: string }> = [];
    const count = await this.getMovieCount();
    
    for (let i = 0; i < count; i++) {
      const title = await this.getMovieTitleByIndex(i);
      const price = await this.getMoviePriceByIndex(i);
      moviesInfo.push({ title, price });
    }
    
    return moviesInfo;
  }

  /**
   * Verifica se um filme específico está na lista
   */
  async isMovieInList(movieTitle: string): Promise<boolean> {
    const movieCard = this.movieCards.filter({ hasText: movieTitle });
    return await this.isElementVisible(movieCard);
  }
}
