import {type Page, type Locator} from '@playwright/test';
export class OrdersPage{
        page:Page;
        tableROw:Locator;
    constructor(page:Page){
        this.page = page;
        this.tableROw = this.page.locator("tbody tr");
    }
   async clickViewBtnOfOrderId(orderId:any) {

    const row = this.tableROw.filter({ hasText: orderId });

    await row.waitFor();

    await row.getByRole("button", { name: "View" }).click();

}
    

}
