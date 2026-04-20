const {test,expect,request} = require("@playwright/test")
const {ApiUtils} = require("./utils/apiUtils/ApiUtils")
const loginPayload = {userEmail: "veeru@gmail.com", userPassword: "Veeru@123"};

const placeOrderPayload = {orders: [{country: "Australia", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
const fakePayload = {data:[],message:"No Orders"} 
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
    
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route=>{
           const response = await page.request.fetch(route.request());
           let body = JSON.stringify(fakePayload);
           await route.fulfill({
                response,
                body,
           })
        })
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");    
    await page.waitForLoadState("networkidle");

    await page.getByRole("button",{name:"ORDERS"}).click();
    await page.pause();
    //wright code for empty case

    await page.pause();
    



});