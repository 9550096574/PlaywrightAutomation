import {type Page, type Locator} from '@playwright/test';
export class LoginPage{
       page : Page;
       userName:Locator;
       passWord:Locator;
       loginBtn:Locator;
    constructor(page:Page){
        this.page = page;
        this.userName = this.page.getByPlaceholder("email@example.com");
        this.passWord = this.page.getByPlaceholder("enter your passsword");
        this.loginBtn = this.page.locator("input[class*=login-btn]")

    }


    async goTO(){
        await this.page.goto("https://rahulshettyacademy.com/client");
    }

    async logIntoClient(email:any,password:any){
        await this.userName.fill(email);
        await this.passWord.fill(password);
        await this.loginBtn.click();
       // await this.page.waitForLoadState("networkidle");
    }
    
}
