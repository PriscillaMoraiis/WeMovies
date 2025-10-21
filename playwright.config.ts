import { defineConfig, devices } from '@playwright/test';

/**
 * Configuração do Playwright para testes E2E do WeMovies
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  // Diretório base para os testes
  testDir: './tests',
  
  // Tempo limite global para cada teste (30 segundos)
  timeout: 30 * 1000,
  
  // Tempo limite para expectativas (10 segundos)
  expect: {
    timeout: 10 * 1000,
  },
  
  // Executar testes em paralelo
  fullyParallel: true,
  
  // Falhar o build no CI se você deixar test.only no código
  forbidOnly: !!process.env.CI,
  
  // Tentar novamente apenas no CI
  retries: process.env.CI ? 2 : 0,
  
  // Número de workers para execução paralela
  workers: process.env.CI ? 1 : undefined,
  
  // Configurações de relatório
  reporter: [
    ['html'],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/results.xml' }],
    ['list']
  ],
  
  // Configurações globais compartilhadas
  use: {
    // URL base da aplicação
    baseURL: 'http://wemovies-qa.s3-website.us-east-2.amazonaws.com',
    
    // Configurações de trace
    trace: 'on-first-retry',
    
    // Configurações de screenshot
    screenshot: 'only-on-failure',
    
    // Configurações de vídeo
    video: 'on',
    
    // Configurações de viewport
    viewport: { width: 1280, height: 720 },
    
    // Configurações de navegação
    navigationTimeout: 30000,
    actionTimeout: 10000,
  },

  // Configurações específicas por projeto (browsers)
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        channel: 'chrome' // Usar Chrome instalado no sistema
      },
    },
  ],

  // Configurações do servidor de desenvolvimento (se necessário)
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
