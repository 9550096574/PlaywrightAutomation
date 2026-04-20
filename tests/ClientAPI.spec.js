const {test,expect} = require("@playwright/test")

test.only("Login with error Handling",async({page})=>
{
    const email = "veeru@gmail.com"
    const userName = page.locator("#userEmail");
    const passWord = page.locator("#userPassword");
    const productName = "ZARA COAT 3"
    const products = page.locator(".card-body");
    await page.goto("https://rahulshettyacademy.com/client");
    await userName.fill(email);
    await passWord.fill("veeru");
    await page.locator("input[class*=login-btn]").click();
    await userName.fill(" ");
    await passWord.fill(" ");
    await userName.fill(email);
    await passWord.fill("Veeru@123");
    await page.locator("input[class*=login-btn]").click();
//    await page.waitForLoadState("networkidle");
    await products.nth(0).waitFor();
    const list = await page.locator(".card-body b").allTextContents();
    console.log(list);
    await page.pause();
   // console.log(await page.locator(".card-body b").first().textContent());
    const count =await products.count();
    for(let i=0;i<count;i++){
        if(await products.nth(i).locator("b").textContent() === productName){
              await  products.nth(i).locator("text= Add To Cart").click();
              break;
        }
    }
    await page.locator("[routerlink*=cart]").click();
    await page.locator("h3").first().waitFor();
   // await page.waitForLoadState("networkidle");
    const bool = await page.locator(`h3:has-text("${productName}")`).isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    await expect(page.locator("label[type=text]")).toHaveText(email);
    const countryInput = page.locator("[placeholder='Select Country']");
    await countryInput.pressSequentially("ind");

    const results = page.locator("[class*='ta-results']");
    await results.first().waitFor(); // ensure suggestions loaded

    const resultcount = await results.count();

    for (let i = 0; i < resultcount; i++) {
        const country = (await results.nth(i).textContent())?.trim();
        if (country && country.includes("India")) {
        await results.nth(i).click();
        break;
    }
}
    await page.locator("[class*='submit']").click();
   await expect(page.locator(".hero-primary"))
    .toHaveText(" Thankyou for the order. ");

const orderText = await page.locator("label.ng-star-inserted").textContent();
console.log("Order element"+orderText);

const orderId = orderText.split(" ")[2];

console.log("Order id>"+orderId);

await page.locator(".btn.btn-custom[routerlink='/dashboard/myorders']").click();
const orders = page.locator("tbody tr");

await orders.first().waitFor();

const orderCount = await orders.count();

for (let i = 0; i < orderCount; i++) {

    const rowText = (await orders.nth(i).locator("th").textContent())?.trim();

    console.log("Checking:", rowText); // debug

    if (rowText === orderId) {

        await orders.nth(i).locator("button").first().click();

        console.log("Order found and clicked");
        await page.pause();

        break;
        
    }
}
console.log("wait");
await page.pause();
    



});