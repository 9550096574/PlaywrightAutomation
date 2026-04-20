class ConfirmationPage{
    constructor(page){
        this.page = page;
        this.successMsg = this.page.getByText("Thankyou for the order.");
        this.orderCompeleteText =this.page.locator("label.ng-star-inserted");
        this.OrderBtn = this.page.getByRole("button",{name:"ORDERS"});


    }

    async isOrderSuccessMsgDisplayed(){
        await this.successMsg.waitFor({ state: 'visible' });
        return await this.successMsg.isVisible();
    }
        
    
    async getOrderId(){
        const orderText = await this.orderCompeleteText.textContent();
        console.log("Order element"+orderText);
        const orderId = orderText.split(" ")[2];
        console.log("Order id>"+orderId);
        return orderId;
    }
    async clickOrdersPage(){
        await this.OrderBtn.click();

    }
        
    
    
    

}
module.exports = {ConfirmationPage};