import {Page}from '@playwright/test';

export class LoginPage {
    constructor(private page: Page) {}

    async navigate(){
        await this.page.goto('https://plataforma.dev.e2etreinamentos.com.br');


    }

    async clickLoginButton(){
        await this.page.locator('button.btn-entar').click();
    }
    async fillLoginForm(email: string, password:string ) {
    await this.page.getByPlaceholder('Digite seu e-mail').fill(email);
    await this.page.getByPlaceholder('Senha').fill(password);
}

 async submit (){

    const confimButton = this.page.getByRole('button',{name: 'Sim, encerrar'});

    await this.page.locator('button.btn-login').click();
    try{
        await confimButton.waitFor({ state : 'visible', timeout: 5000});
        await confimButton.click({force:true});
    }catch (e){
        console.log('modal não apareceu, seguindo normalmente');
    }
}
}