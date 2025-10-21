/**
 * Fixtures simplificados com dados essenciais para test-wemovies.spec.ts
 */
export const testData = {
  // URL base da aplicação
  baseUrl: 'http://wemovies-qa.s3-website.us-east-2.amazonaws.com',
  
  // Mensagens esperadas
  messages: {
    emptyCart: 'Parece que não há nada por aqui :(',
    success: 'sucesso',
    order: 'pedido'
  },
  
  // Timeouts para testes
  timeouts: {
    short: 1000,
    medium: 2000,
    long: 3000
  }
};
