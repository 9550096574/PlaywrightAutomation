const {test,expect} = require("@playwright/test")
test("testing getBy features", async({page})=>{

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.locator("input[name='name']").first().fill("Veeru");
    await page.getByPlaceholder("Password").fill("Veer123");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    expect(await page.getByLabel("Check me out if you Love IceCreams!").isChecked()).toBeTruthy();
    await page.getByLabel("Employed").click();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByText("Submit").click();
    expect(await page.getByText("Success! The Form has been submitted successfully!.").isVisible()).toBeTruthy();
    await page.getByRole("link",{name:"Shop"}).click();
    await page.locator(".card").filter({hasText:"Nokia Edge"}).getByRole("button",{name:"Add"}).click();
    await page.pause();    


});