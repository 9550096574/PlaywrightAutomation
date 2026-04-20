const {When , Then , Given} = require('@cucumber/cucumber');
const {POManager} = require('../../pages/POManager');
const {expect} = require('@playwright/test');

let orderId;    
       
     Given('Login to Ecommerce Website with {string} and {string}', {timeout:100*1000},async function (email, password) {
              
              this.loginPage = this.poManager.getLoginPage();
              await this.loginPage.goTO();
              await this.loginPage.logIntoClient(email,password);
        });
       
     //When Add "Zara Coat 3" product to Cart
      
       
     When('Add {string} product to Cart', {timeout:100*1000},async function (productName) {
            const dashboardPage =  this.poManager.getDashboardPage();
            await dashboardPage.printAllItems();
            await dashboardPage.addItemToCart(productName);
            await dashboardPage.goTOCartPage();
        });
     Then('Verify {string} product is displaying in cart', {timeout:100*1000},async function (productName) {
           
            const checkOutPage =  this.poManager.getCheckOutPage();
            this.page.waitForLoadState('networkidle')
            const bool =await checkOutPage.verifyAddedItemDisplay(productName);
            expect(bool).toBeTruthy();
            await checkOutPage.clickCheckOut();
         });
       
    When('Enter Valid Details and Place Order with Country {string}', {timeout:100*1000},async function (country) {
           const placeOrder = this.poManager.getPlaceOrderPage();
           //await placeOrder.verifyEmail(email)
           await placeOrder.getCountrySelected(country);
           await placeOrder.placeOrder();
           
         });
       
    Then('Verify Order is successfully Placed',{timeout:100*1000},async function () {
          await this.page.waitForLoadState('networkidle');
          this.confirmationPage =  this.poManager.getConfirmationPage();
          //await this.page.pause();
          const isVisible = await this.confirmationPage.isOrderSuccessMsgDisplayed();
          expect(isVisible).toBeTruthy();
          orderId = await this.confirmationPage.getOrderId();
         });
       
    When('Go to Orders Detail Page',{timeout:100*1000},async function () {
          await this.confirmationPage.clickOrdersPage();
         });
    Then('Check Placed Order is displaying with view Order Details',{timeout:100*1000},async function () {
           const ordersPage =  this.poManager.getOrdersPage();
           await ordersPage.clickViewBtnOfOrderId(orderId);
         });
    Then('Verify Password Incorrect Error Message',async function () {
            expect(await this.loginPage.validateLoginError()).toBeTruthy();
         });     