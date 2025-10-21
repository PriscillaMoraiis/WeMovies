import { test, expect } from '@playwright/test';

test.describe('WeMovies - Testes de API', () => {
  test('deve verificar se a aplicação responde corretamente', async ({ request }) => {
    // Teste básico para verificar se a aplicação está online
    const response = await request.get('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    expect(response.status()).toBe(200);
    
    const content = await response.text();
    expect(content).toContain('WeMovies');
  });

  test('deve verificar headers da aplicação', async ({ request }) => {
    const response = await request.get('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    
    // Verificar headers importantes
    const contentType = response.headers()['content-type'];
    expect(contentType).toContain('text/html');
    
    // Verificar se não há erros de servidor
    expect(response.status()).toBeLessThan(400);
  });

  test('deve verificar performance da aplicação', async ({ request }) => {
    const startTime = Date.now();
    
    const response = await request.get('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    
    // Verificar se a resposta foi rápida (menos de 5 segundos)
    expect(responseTime).toBeLessThan(5000);
    expect(response.status()).toBe(200);
  });

  test('deve verificar recursos estáticos', async ({ request }) => {
    // Verificar se a aplicação carrega recursos CSS/JS
    const response = await request.get('http://wemovies-qa.s3-website.us-east-2.amazonaws.com/');
    const content = await response.text();
    
    // Verificar se há referências a arquivos CSS ou JS
    expect(content).toMatch(/\.(css|js|png|jpg|jpeg|gif|svg)/);
  });
});
