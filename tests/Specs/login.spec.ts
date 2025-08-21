import { test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test('Login deve funcionar com credenciais válidas', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  

  await loginPage.fillLoginForm('anderson1@e2etreinamentos.com.br', '123456');
  await loginPage.submit();
  await loginPage.validateLoginSuccess();
});