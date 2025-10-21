/**
 * Fixtures com dados de teste para o WeMovies
 */
export const testData = {
  // Dados de filmes para teste
  movies: {
    popular: [
      { title: 'O Poderoso Chefão', price: 'R$ 29,90' },
      { title: 'Pulp Fiction', price: 'R$ 24,90' },
      { title: 'O Senhor dos Anéis', price: 'R$ 34,90' },
      { title: 'Matrix', price: 'R$ 19,90' },
      { title: 'Titanic', price: 'R$ 27,90' }
    ],
    action: [
      { title: 'John Wick', price: 'R$ 22,90' },
      { title: 'Mad Max', price: 'R$ 18,90' },
      { title: 'Duro de Matar', price: 'R$ 21,90' }
    ],
    comedy: [
      { title: 'Se Beber, Não Case', price: 'R$ 16,90' },
      { title: 'As Branquelas', price: 'R$ 14,90' },
      { title: 'Todo Mundo em Pânico', price: 'R$ 12,90' }
    ]
  },

  // Dados de usuário para teste
  user: {
    valid: {
      name: 'João Silva',
      email: 'joao.silva@teste.com',
      phone: '(11) 99999-9999'
    },
    invalid: {
      name: '',
      email: 'email-invalido',
      phone: '123'
    }
  },

  // Dados de pagamento para teste
  payment: {
    creditCard: {
      number: '4111 1111 1111 1111',
      expiry: '12/25',
      cvv: '123',
      name: 'João Silva'
    },
    pix: {
      key: 'joao.silva@teste.com'
    }
  },

  // Mensagens esperadas
  messages: {
    success: {
      orderConfirmed: 'Pedido realizado com sucesso!',
      itemAddedToCart: 'Item adicionado ao carrinho',
      itemRemovedFromCart: 'Item removido do carrinho'
    },
    error: {
      invalidEmail: 'Email inválido',
      requiredField: 'Campo obrigatório',
      paymentFailed: 'Pagamento não autorizado'
    },
    empty: {
      cart: 'Seu carrinho está vazio',
      search: 'Nenhum filme encontrado'
    }
  },

  // URLs das páginas
  urls: {
    home: '/',
    cart: '/cart',
    checkout: '/checkout',
    orderConfirmation: '/order-confirmation'
  },

  // Timeouts para testes
  timeouts: {
    short: 5000,
    medium: 10000,
    long: 30000
  }
};

/**
 * Dados de configuração para testes
 */
export const testConfig = {
  // Configurações de ambiente
  environment: {
    baseUrl: 'http://wemovies-qa.s3-website.us-east-2.amazonaws.com',
    isProduction: false,
    isStaging: true
  },

  // Configurações de navegador
  browser: {
    viewport: { width: 1280, height: 720 },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
  },

  // Configurações de teste
  test: {
    retries: 2,
    timeout: 30000,
    parallel: true
  }
};
