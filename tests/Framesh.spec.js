const {test,expect} = require("@playwright/test")

test("frames testing", async ({page})=>{
    // await page.goto("https://www.google.com/");
    // await page.pause();
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goBack();
    // await page.goForward();
    await expect(page.getByPlaceholder("Hide/Show Example")).toBeVisible();
    await page.locator("#name").screenshot({path:'screenshot2.png'});
    await page.locator("#hide-textbox").click();
    await page.screenshot({path:'screenshot.png'});
    await expect(page.getByPlaceholder("Hide/Show Example")).toBeHidden();
    page.on("dialog",dialog=>dialog.dismiss());
    await page.locator("##hide-textbox").click();
    page.on("dialog",dialog=>dialog.accept());
    await page.locator("#hide-textbox").click();
    await page.getByText("Mouse Hover").hover();

    const newFrame = page.frameLocator("courses-iframe");
    await newFrame.locator("'a[href*='lifetime-access']':visible").click();
});
test.only("visual testing", async({page})=>{
    page.goto("https://www.makemytrip.com/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');

});