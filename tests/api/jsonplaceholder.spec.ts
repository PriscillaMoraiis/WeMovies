import { test, expect } from '@playwright/test';

test.describe('Testes de API', () => {
  test('deve retornar dados válidos da API JSONPlaceholder', async ({ request }) => {
    // Teste GET - Buscar posts
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);
    
    const data = await response.json();
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('title');
    expect(data).toHaveProperty('body');
    expect(data).toHaveProperty('userId');
  });

  test('deve criar um novo post via API', async ({ request }) => {
    const newPost = {
      title: 'Teste de Post',
      body: 'Este é um post de teste',
      userId: 1
    };

    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: newPost
    });

    expect(response.status()).toBe(201);
    
    const data = await response.json();
    expect(data).toHaveProperty('id');
    expect(data.title).toBe(newPost.title);
    expect(data.body).toBe(newPost.body);
    expect(data.userId).toBe(newPost.userId);
  });

  test('deve atualizar um post existente', async ({ request }) => {
    const updatedPost = {
      id: 1,
      title: 'Post Atualizado',
      body: 'Conteúdo atualizado',
      userId: 1
    };

    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
      data: updatedPost
    });

    expect(response.status()).toBe(200);
    
    const data = await response.json();
    expect(data.title).toBe(updatedPost.title);
    expect(data.body).toBe(updatedPost.body);
  });

  test('deve deletar um post', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);
  });

  test('deve lidar com erros de API', async ({ request }) => {
    // Teste com endpoint inexistente
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/999999');
    expect(response.status()).toBe(404);
  });
});
