// Arquivo de setup para testes unitários
// Este arquivo é executado antes de cada teste

// Configurações globais para testes
global.console = {
  ...console,
  // Suprime logs durante os testes para manter a saída limpa
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};

// Configurações de timeout para testes
jest.setTimeout(30000);

// Mock de módulos externos se necessário
jest.mock('fs', () => ({
  promises: {
    readFile: jest.fn(),
    writeFile: jest.fn(),
  },
}));
