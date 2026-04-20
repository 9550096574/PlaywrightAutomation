class CheckOutPage{
    constructor(page){
        this.page = page;
        this.item = this.page.locator("h3");
        this.checkOutBtn = this.page.getByRole("button",{name:"Checkout"});

    }

    async verifyAddedItemDisplay(productName){

        await this.item.first().waitFor();
        const bool = await this.page.locator(`h3:has-text("${productName}")`).isVisible();
        return bool;
    }

    async clickCheckOut(){
        await this.checkOutBtn.click();

    }
    
}
module.exports = {CheckOutPage};