const {test,expect} = require("@playwright/test");


test("baisc ui test" , async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("Consultant");
    await page.pause();
    const userRadio = page.locator(".radiotextsty").nth(1);
   // await expect(userRadio).toBeChecked();
    console.log(await userRadio.isChecked());
    await userRadio.click();
    await page.locator("#okayBtn").click();
    await expect(userRadio).toBeChecked();
    //checkbox
    const termCheckbox = page.locator("#terms");
    expect(await termCheckbox.isChecked()).toBeFalsy();
    await termCheckbox.click();
    expect(await termCheckbox.isChecked()).toBeTruthy();
    //new Window
    const blinkText = page.locator(".blinkingText").first();
    await expect(blinkText).toHaveAttribute("class","blinkingText");
    await blinkText.click();



});
test("using page", async({page})=>{

   await page.goto("https://www.google.com/");
   await expect(page).toHaveTitle("Google");
   
}
);
test("windo handling", async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const blinkText = page.locator(".blinkingText").first();
    await expect(blinkText).toHaveAttribute("class","blinkingText");
    await page.pause();
    const [page2] =await Promise.all([
        context.waitForEvent('page'),
        blinkText.click()
    ]);
    console.log(await page2.title());
    const str1 = await page2.locator(".im-para.red").textContent();
    const str2 = (str1.split("@")[1]).split(" ")[0];
    console.log(str2);
    const userName = page.locator("#username");
    await userName.fill(str2);
    console.log(await userName.inputValue());
    await page.pause();

   
}
);
