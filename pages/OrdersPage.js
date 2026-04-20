class OrdersPage{
    constructor(page){
        this.page = page;
        this.tableROw = this.page.locator("tbody tr");
    }
   async clickViewBtnOfOrderId(orderId) {

    const row = this.tableROw.filter({ hasText: orderId });

    await row.waitFor();

    await row.getByRole("button", { name: "View" }).click();

}
    

}
module.exports = {OrdersPage};