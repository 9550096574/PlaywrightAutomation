const {test,expect} = require("@playwright/test")
const email = "veeru@gmail.com"

let webContext;
test.beforeAll( async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const userName = page.getByPlaceholder("email@example.com");
    const passWord = page.getByPlaceholder("enter your passsword");
    await userName.fill(email);
    await passWord.fill("Veeru@123");
    await page.locator("input[class*=login-btn]").click();
    await context.storageState({path:'state.json'});
    webContext = await browser.newContext({storageState:'state.json'})



})


test.only("Login with error Handling",async()=>
{
    const page = await webContext.newPage();
    await page.pause();
    await page.goto("https://rahulshettyacademy.com/client");
    const productName = "ZARA COAT 3"
    const products = page.locator(".card-body");
    
//    await page.waitForLoadState("networkidle");
    await products.nth(0).waitFor();
    const list = await page.locator(".card-body b").allTextContents();
    console.log(list);
    await page.locator(".card-body").filter({hasText:""+productName+""}).getByRole("button",{name:" Add To Cart"}).click();
    await page.pause();
    await page.locator("li").getByRole("button",{name:"Cart"}).click();
    await page.locator("h3").first().waitFor();
   // await page.waitForLoadState("networkidle");
    const bool = await page.locator(`h3:has-text("${productName}")`).isVisible();
    expect(bool).toBeTruthy();
    await page.getByRole("button",{name:"Checkout"}).click();
    await expect(page.locator("label[type=text]")).toHaveText(email);
    const countryInput = page.getByPlaceholder("Select Country");
    await countryInput.pressSequentially("ind");
    await page.getByRole("button",{name:"India"}).nth(1).click();
    await page.getByText("Place Order").click();
    await page.waitForLoadState("networkidle");
    expect(await page.getByText("Thankyou for the order.").isVisible()).toBeTruthy();
    
const orderText = await page.locator("label.ng-star-inserted").textContent();
console.log("Order element"+orderText);
const orderId = orderText.split(" ")[2];
console.log("Order id>"+orderId);

await page.getByRole("button",{name:"ORDERS"}).click();
await page.locator("tbody tr").filter({hasText:""+orderId+""}).getByRole("button",{name:"View"}).click();

await page.pause();
    



});