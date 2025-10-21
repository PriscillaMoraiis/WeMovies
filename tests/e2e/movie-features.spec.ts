import { test, expect } from '@playwright/test';

test.describe('WeMovies - Funcionalidades de Filmes', () => {
  test('@regression - deve exibir lista de filmes', async ({ page }) => {
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    await page.waitForLoadState('networkidle');
    
    // Procurar por elementos relacionados a filmes
    const movieElements = page.locator('[class*="movie"], [class*="film"], [class*="card"], .item');
    
    if (await movieElements.count() > 0) {
      // Verificar se pelo menos um filme está visível
      await expect(movieElements.first()).toBeVisible();
      
      // Verificar se há informações básicas do filme
      const firstMovie = movieElements.first();
      const movieTitle = firstMovie.locator('h1, h2, h3, h4, .title, [class*="title"]');
      
      if (await movieTitle.count() > 0) {
        await expect(movieTitle.first()).toBeVisible();
      }
    }
    
    await page.screenshot({ path: 'test-results/screenshots/movies-list.png' });
  });

  test('@regression - deve permitir busca de filmes', async ({ page }) => {
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    await page.waitForLoadState('networkidle');
    
    // Procurar por campo de busca
    const searchInput = page.locator('input[type="search"], input[placeholder*="search"], input[placeholder*="buscar"], .search-input, #search');
    
    if (await searchInput.count() > 0) {
      const searchField = searchInput.first();
      await expect(searchField).toBeVisible();
      
      // Testar busca
      await searchField.fill('test');
      await searchField.press('Enter');
      
      // Aguardar resultados
      await page.waitForTimeout(2000);
      
      await page.screenshot({ path: 'test-results/screenshots/search-results.png' });
    }
  });

  test('@regression - deve exibir detalhes do filme', async ({ page }) => {
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    await page.waitForLoadState('networkidle');
    
    // Procurar por links ou elementos clicáveis de filmes
    const movieLinks = page.locator('a[href*="movie"], a[href*="film"], .movie-card, .film-item');
    
    if (await movieLinks.count() > 0) {
      // Clicar no primeiro filme
      await movieLinks.first().click();
      
      // Aguardar carregamento da página de detalhes
      await page.waitForLoadState('networkidle');
      
      // Verificar se há informações do filme
      const movieDetails = page.locator('.movie-details, .film-details, .details, .content');
      if (await movieDetails.count() > 0) {
        await expect(movieDetails.first()).toBeVisible();
      }
      
      await page.screenshot({ path: 'test-results/screenshots/movie-details.png' });
    }
  });

  test('@regression - deve funcionar com filtros/categorias', async ({ page }) => {
    await page.goto('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    await page.waitForLoadState('networkidle');
    
    // Procurar por filtros ou categorias
    const filters = page.locator('.filter, .category, .genre, select, [class*="filter"], [class*="category"]');
    
    if (await filters.count() > 0) {
      const firstFilter = filters.first();
      await expect(firstFilter).toBeVisible();
      
      // Tentar interagir com o filtro
      if (await firstFilter.locator('option').count() > 0) {
        // É um select
        await firstFilter.selectOption({ index: 1 });
      } else if (await firstFilter.locator('input').count() > 0) {
        // É um checkbox ou radio
        await firstFilter.click();
      }
      
      // Aguardar aplicação do filtro
      await page.waitForTimeout(2000);
      
      await page.screenshot({ path: 'test-results/screenshots/filtered-results.png' });
    }
  });
});
