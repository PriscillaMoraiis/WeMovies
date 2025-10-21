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
- **Custom Commands**: Padrão para reutilização de comandos 

## 📁 Estrutura do Projeto

```
WeMovies/
├── src/
│   ├── pages/                 # Page Object Models (simplificados)
│   │   ├── BasePage.ts        # Classe base para todas as páginas
│   │   └── index.ts          # Exportações das páginas
│   ├── utils/
│   │   ├── CustomCommands.ts  # Comandos customizados para reutilização de comandos
│   │   └── TestUtils.ts      # Utilitários mínimos para testes
│   └── fixtures/
│       └── testData.ts       # Dados essenciais de teste
├── tests/
│   └── e2e/                  # Testes End-to-End
│       └── test-wemovies.spec.ts # Único arquivo de teste com 3 cenários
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
# Executar apenas testes E2E
npm run test:e2e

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

O projeto contém **apenas um arquivo de teste** (`test-wemovies.spec.ts`) com **3 cenários principais**:

### 1. Cenário 1: Compra com um item - Fluxo Happy Path
- ✅ Navegação para a página home
- ✅ Adição de um item ao carrinho
- ✅ Navegação para o carrinho
- ✅ Finalização da compra (checkout)
- ✅ Verificação de sucesso da compra
- ✅ Screenshot da página final

### 2. Cenário 2: Compra com múltiplos itens
- ✅ Navegação para a página home
- ✅ Adição de múltiplos itens ao carrinho
- ✅ Navegação para o carrinho
- ✅ Finalização da compra (checkout)
- ✅ Verificação de sucesso da compra
- ✅ Screenshot da página final

### 3. Cenário 3: Adicionar e remover item do carrinho
- ✅ Navegação para a página home
- ✅ Adição de item ao carrinho
- ✅ Navegação para o carrinho
- ✅ Remoção do item do carrinho
- ✅ Verificação de carrinho vazio
- ✅ Verificação de estado final
- ✅ Screenshot da página final

### 🎥 Evidências em Vídeo
Todos os cenários gravam vídeo completo da execução para evidência dos testes.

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

### Custom Commands Pattern
- **CustomCommands.ts**: Centraliza lógica repetitiva
- Elimina código duplicado entre testes
- Melhora manutenibilidade e legibilidade
- Métodos reutilizáveis para ações comuns

### Page Object Model (Simplificado)
- **BasePage.ts**: Classe base mínima
- Page Objects específicos removidos (não utilizados)
- Foco na simplicidade e eficiência

### Estrutura de Testes
- **Único arquivo**: `test-wemovies.spec.ts`
- **3 cenários**: Cobertura minima do fluxo
- **Custom Commands**: Reutilização de código
- **Evidências**: Screenshots e vídeos automáticos

### Dados de Teste
- **testData.ts**: Dados essenciais apenas
- Configurações mínimas necessárias
- URL base e mensagens esperadas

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

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👥 Equipe

Desenvolvido com foco em validação do WeMovies.

---


**Nota**: Este projeto foi desenvolvido como parte de um desafio de automação de testes, implementando as melhores práticas de qualidade de software e automação E2E.
