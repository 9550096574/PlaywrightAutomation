const {test,expect,request} = require("@playwright/test")
const {ApiUtils} = require("./utils/apiUtils/ApiUtils")
const loginPayload = {userEmail: "veeru@gmail.com", userPassword: "Veeru@123"};

const placeOrderPayload = {orders: [{country: "Australia", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let token;
let orderId;
let response;


test.beforeAll( async()=>{
        const apiContext = await request.newContext();

        const apiUtils =new ApiUtils(apiContext,loginPayload,placeOrderPayload);
        response = await apiUtils.placeOrder();
        token = response.token;
        orderId = response.orderId;
})

test.only("Login with error Handling",async({page})=>
{
    await page.addInitScript((value)=>{
        window.localStorage.setItem('token',value);
    },token);
    
    const productName = "ZARA COAT 3"
    const products = page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client");
    await page.waitForLoadState("networkidle");
    await page.getByRole("button",{name:"ORDERS"}).click();
    await page.pause();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        async route=>{
            route.continue({
                "url":"https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=69dbaf4ef86ba51a655e63b7",

            })
        }
    )
    await page.locator("tbody tr").filter({hasText:""+orderId+""}).getByRole("button",{name:"View"}).click();

    await page.pause();
    



});