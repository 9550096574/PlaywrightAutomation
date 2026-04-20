class LoginPage{

    constructor(page){
        this.page = page;
        this.userName = this.page.getByPlaceholder("email@example.com");
        this.passWord = this.page.getByPlaceholder("enter your passsword");
        this.loginBtn = this.page.locator("input[class*=login-btn]")
        this.loginError = this.page.getByText("Incorrect email or password.")

    }


    async goTO(){
        await this.page.goto("https://rahulshettyacademy.com/client");
    }

    async logIntoClient(email,password){
        await this.userName.fill(email);
        await this.passWord.fill(password);
        await this.loginBtn.click();
       // await this.page.waitForLoadState("networkidle");
    }
    async validateLoginError(){
        console.log(await this.loginError.containText());
        return this.loginError.isVisible();
    }
    
}
module.exports = {LoginPage};