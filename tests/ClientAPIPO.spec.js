const {test,expect} = require("@playwright/test");
const {POManager} = require("../pages/POManager");
//json to string to object
const dataSet = require("../resources/testdata/ClientAPIPOTestData.json")
for(const data of dataSet){
test(`@Web Login with error Handling for ${data.productName}`,async({page})=>
{
    console.log(dataSet);
    // const email = "veeru@gmail.com";
    // const password = "Veeru@123";
    // const productName = "ZARA COAT 3"
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    await loginPage.goTO();
    await loginPage.logIntoClient(data.email,data.password);
    const dashboardPage =  poManager.getDashboardPage();
    await dashboardPage.printAllItems();
    await dashboardPage.addItemToCart(data.productName);
    await dashboardPage.goTOCartPage();
    const checkOutPage =  poManager.getCheckOutPage();
    const bool =await checkOutPage.verifyAddedItemDisplay(data.productName);
    expect(bool).toBeTruthy();
    await checkOutPage.clickCheckOut();
    const placeOrder = poManager.getPlaceOrderPage();
    //await placeOrder.verifyEmail(email)
    await placeOrder.getCountrySelected("India");
    await placeOrder.placeOrder();
    await page.waitForLoadState('networkidle');
    const confirmationPage =  poManager.getConfirmationPage();
    const isVisible = await confirmationPage.isOrderSuccessMsgDisplayed();
    expect(isVisible).toBeTruthy();
    const orderId = await confirmationPage.getOrderId();
    await confirmationPage.clickOrdersPage();
    const ordersPage =  poManager.getOrdersPage();
    await ordersPage.clickViewBtnOfOrderId(orderId);

    



});
}