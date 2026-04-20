const {Before,After,Status,BeforeStep,AfterStep} = require('@cucumber/cucumber');
const {chromium} = require('@playwright/test');
const {POManager} = require('../../pages/POManager');

Before(async function(){
    const browser =await chromium.launch({
                headless:false
              });
              const context = await browser.newContext();
              this.page =  await context.newPage();
              this.poManager = new POManager(this.page);

});
After(async function(){
    console.log("I am last to execute");
})
BeforeStep(function(){

});


AfterStep(async function ({ result }) {
    if (result.status === Status.FAILED) {
        await this.page.screenshot({ path: 'screenshot3.png' });
    }
});
