import {type Page, type Locator} from '@playwright/test';
export class ConfirmationPage{
       page : Page;
       successMsg:Locator;
       orderCompeleteText:Locator;
       OrderBtn:Locator;

    constructor(page:Page){
        this.page = page;
        this.successMsg = this.page.getByText("Thankyou for the order.");
        this.orderCompeleteText =this.page.locator("label.ng-star-inserted");
        this.OrderBtn = this.page.getByRole("button",{name:"ORDERS"});


    }

    async isOrderSuccessMsgDisplayed(){
        return await this.successMsg.isVisible();
    }
    async getOrderId(){
        let orderText:any;
        orderText = await this.orderCompeleteText.textContent();
        console.log("Order element"+orderText);
        const orderId = orderText.split(" ")[2];
        console.log("Order id>"+orderId);
        return orderId;
    }
    async clickOrdersPage(){
        await this.OrderBtn.click();

    }
        
    
    
    

}
