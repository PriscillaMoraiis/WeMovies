# Dockerfile para executar testes E2E do WeMovies
FROM mcr.microsoft.com/playwright:v1.40.0-focal

# Define o diretório de trabalho
WORKDIR /app

# Copia os arquivos de dependências
COPY package*.json ./

# Instala as dependências
RUN npm ci

# Copia o código fonte
COPY . .

# Instala os navegadores do Playwright
RUN npx playwright install --with-deps

# Comando padrão para executar os testes
CMD ["npm", "run", "test"]
