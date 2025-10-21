import { test, expect } from '@playwright/test';

test.describe('Testes de Formulário', () => {
  test('deve preencher e submeter formulário de contato', async ({ page }) => {
    await page.goto('https://httpbin.org/forms/post');
    
    // Preencher campos do formulário
    await page.fill('input[name=custname]', 'João Silva');
    await page.fill('input[name=custtel]', '11999999999');
    await page.fill('input[name=custemail]', 'joao@email.com');
    await page.selectOption('select[name=size]', 'large');
    await page.check('input[name=topping][value=bacon]');
    await page.check('input[name=topping][value=cheese]');
    await page.fill('textarea[name=comments]', 'Comentário de teste');
    
    // Submeter o formulário
    await page.click('input[type=submit]');
    
    // Verificar se foi redirecionado para a página de confirmação
    await expect(page).toHaveURL(/httpbin\.org\/post/);
    
    // Verificar se os dados foram enviados corretamente
    const responseText = await page.textContent('pre');
    expect(responseText).toContain('João Silva');
    expect(responseText).toContain('11999999999');
    expect(responseText).toContain('joao@email.com');
  });

  test('deve validar campos obrigatórios', async ({ page }) => {
    await page.goto('https://httpbin.org/forms/post');
    
    // Tentar submeter sem preencher campos obrigatórios
    await page.click('input[type=submit]');
    
    // Verificar se ainda está na mesma página (formulário não foi submetido)
    await expect(page).toHaveURL(/httpbin\.org\/forms\/post/);
  });

  test('deve funcionar com diferentes tipos de input', async ({ page }) => {
    await page.goto('https://httpbin.org/forms/post');
    
    // Testar diferentes tipos de input
    await page.fill('input[name=custname]', 'Teste');
    await page.fill('input[name=custtel]', '123456789');
    await page.fill('input[name=custemail]', 'teste@teste.com');
    
    // Testar seleção de opções
    await page.selectOption('select[name=size]', 'medium');
    
    // Testar checkboxes
    await page.check('input[name=topping][value=onion]');
    
    // Testar textarea
    await page.fill('textarea[name=comments]', 'Teste de textarea');
    
    // Submeter
    await page.click('input[type=submit]');
    
    await expect(page).toHaveURL(/httpbin\.org\/post/);
  });
});
