class DashboardPage{
    constructor(page){
        this.page = page;
        this.list = this.page.locator(".card-body b");
        this.products =this.page.locator(".card-body");
        this.cart = this.page.locator("li").getByRole("button",{name:"Cart"});
    }

    async printAllItems(){
        await this.products.nth(0).waitFor();
        const list =await this.list.allTextContents();
        console.log(list);
    }
     
    async addItemToCart(productName){
        await this.products.filter({hasText:""+productName+""}).getByRole("button",{name:" Add To Cart"}).click();
    }
    async goTOCartPage(){
        await this.cart.click();
    }

}
module.exports = {DashboardPage};