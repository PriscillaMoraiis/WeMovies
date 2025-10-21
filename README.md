# WeMovies - Testes Automatizados E2E

Este projeto contém testes automatizados End-to-End (E2E) para o WeMovies, um e-commerce simplificado de filmes, desenvolvido com TypeScript e Playwright seguindo as melhores práticas de qualidade de software.

## 🎯 Objetivo

Implementar testes automatizados E2E para validar as funcionalidades principais do WeMovies:
- **Home**: Listagem de filmes
- **Carrinho**: Visualização e alteração de itens
- **Compra Realizada**: Confirmação de pedido

## 🚀 Tecnologias Utilizadas

- **Playwright**: Framework de automação de testes
- **TypeScript**: Linguagem de programação
- **ESLint**: Linter para qualidade do código
- **Prettier**: Formatador de código
- **Page Object Model**: Padrão de design para testes

## 📁 Estrutura do Projeto

```
WeMovies/
├── src/
│   ├── pages/                 # Page Object Models
│   │   ├── BasePage.ts        # Classe base para todas as páginas
│   │   ├── HomePage.ts        # Página de listagem de filmes
│   │   ├── CartPage.ts        # Página do carrinho
│   │   ├── OrderConfirmationPage.ts # Página de confirmação
│   │   └── index.ts          # Exportações das páginas
│   ├── utils/
│   │   └── TestUtils.ts      # Utilitários para testes
│   └── fixtures/
│       └── testData.ts       # Dados de teste
├── tests/
│   ├── e2e/                  # Testes End-to-End
│   │   ├── homepage.spec.ts  # Testes da página home
│   │   ├── cart-features.spec.ts # Testes do carrinho
│   │   ├── complete-purchase-flow.spec.ts # Fluxo completo
│   │   └── smoke-tests.spec.ts # Testes de smoke
│   ├── api/                  # Testes de API
│   └── unit/                 # Testes unitários
├── test-results/             # Resultados dos testes
├── playwright-report/        # Relatórios HTML
├── playwright.config.ts      # Configuração do Playwright
├── tsconfig.json            # Configuração do TypeScript
├── .eslintrc.json           # Configuração do ESLint
├── .prettierrc             # Configuração do Prettier
└── package.json            # Dependências e scripts
```

## 🛠️ Instalação

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd WeMovies
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Instale os navegadores do Playwright**
   ```bash
   npm run install:browsers
   ```

## 🧪 Executando os Testes

### Comandos Principais

```bash
# Executar todos os testes
npm run test

# Executar testes com interface visual
npm run test:ui

# Executar testes em modo debug
npm run test:debug

# Executar testes com navegador visível
npm run test:headed
```

### Comandos Específicos

```bash
# Executar apenas testes de smoke
npm run test:smoke

# Executar apenas testes E2E
npm run test:e2e

# Executar apenas testes de API
npm run test:api

# Executar apenas testes unitários
npm run test:unit
```

### Comandos de Desenvolvimento

```bash
# Gerar código de teste automaticamente
npm run codegen

# Verificar tipos TypeScript
npm run type-check

# Executar linter
npm run lint

# Corrigir problemas do linter
npm run lint:fix
```

## 📊 Relatórios

Após executar os testes, você pode visualizar os relatórios:

```bash
# Abrir relatório HTML
npm run test:report
```

Os relatórios são salvos em:
- **HTML**: `playwright-report/index.html`
- **JSON**: `test-results/results.json`
- **JUnit**: `test-results/results.xml`

## 🎭 Cenários de Teste Implementados

### 1. Navegação e Listagem de Filmes
- ✅ Carregamento da página home
- ✅ Exibição da lista de filmes
- ✅ Informações corretas dos filmes
- ✅ Responsividade em diferentes resoluções

### 2. Funcionalidades do Carrinho
- ✅ Adicionar filmes ao carrinho
- ✅ Atualização do contador
- ✅ Navegação para o carrinho
- ✅ Aumentar/diminuir quantidade
- ✅ Remover itens
- ✅ Cálculo correto do total
- ✅ Estado vazio do carrinho

### 3. Fluxo Completo de Compra
- ✅ Compra com um item
- ✅ Compra com múltiplos itens
- ✅ Confirmação de pedido
- ✅ Informações corretas do pedido
- ✅ Continuar comprando após confirmação

### 4. Testes de Smoke
- ✅ Carregamento básico da aplicação
- ✅ Navegação entre páginas
- ✅ Funcionamento em diferentes navegadores
- ✅ Responsividade

## 🔧 Configuração

### Playwright Config
O arquivo `playwright.config.ts` contém:
- Configurações de timeout
- Configurações de navegadores
- Configurações de relatórios
- URL base da aplicação

### TypeScript Config
O arquivo `tsconfig.json` contém:
- Configurações de compilação
- Paths para imports
- Configurações de strict mode

## 🌐 URL da Aplicação

A aplicação está hospedada em:
**http://wemovies-qa.s3-website.us-east-2.amazonaws.com/**

## 📝 Padrões e Boas Práticas

### Page Object Model
- Cada página tem sua própria classe
- Métodos encapsulam ações específicas
- Seletores centralizados e reutilizáveis

### Nomenclatura
- Seletores com `data-testid`
- Métodos descritivos em inglês
- Comentários em português

### Estrutura de Testes
- Arrange, Act, Assert
- Testes independentes
- Setup e teardown adequados

### Dados de Teste
- Fixtures centralizadas
- Dados reutilizáveis
- Configurações por ambiente

## 🚨 Troubleshooting

### Problemas Comuns

1. **Navegadores não instalados**
   ```bash
   npm run install:browsers
   ```

2. **Timeout nos testes**
   - Verifique a conexão com a internet
   - Aumente o timeout no `playwright.config.ts`

3. **Seletores não encontrados**
   - Verifique se os `data-testid` estão corretos
   - Use `npm run codegen` para gerar seletores

4. **Erros de TypeScript**
   ```bash
   npm run type-check
   ```

## 📈 Próximos Passos

- [ ] Implementar testes de API
- [ ] Adicionar testes de performance
- [ ] Implementar CI/CD
- [ ] Adicionar testes de acessibilidade
- [ ] Implementar testes de segurança

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👥 Equipe

Desenvolvido pela equipe de QA do WeMovies.

---

**Nota**: Este projeto foi desenvolvido como parte de um desafio de automação de testes, implementando as melhores práticas de qualidade de software e automação E2E.
