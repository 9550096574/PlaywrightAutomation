import { customTest } from './utils/fixtures_ts/Testbase';
import { expect } from '@playwright/test';
import { POManager } from '../pages_ts/POManager';

customTest('@TypeScript Login with error Handling', async ({ page, testDataOrder }) => {

    console.log(testDataOrder);

    const poManager = new POManager(page);

    const loginPage = poManager.getLoginPage();

    await loginPage.goTO();

    await loginPage.logIntoClient(
        testDataOrder.email,
        testDataOrder.password
    );

    const dashboardPage = poManager.getDashboardPage();

    await dashboardPage.printAllItems();

    await dashboardPage.addItemToCart(
        testDataOrder.productName
    );

    await dashboardPage.goTOCartPage();

    const checkOutPage = poManager.getCheckOutPage();

    const bool = await checkOutPage.verifyAddedItemDisplay(
        testDataOrder.productName
    );

    expect(bool).toBeTruthy();

    await checkOutPage.clickCheckOut();

    const placeOrder = poManager.getPlaceOrderPage();

    await placeOrder.getCountrySelected("India");

    await placeOrder.placeOrder();
    await page.waitForLoadState('networkidle');

    const confirmationPage = poManager.getConfirmationPage();

    const isVisible =
        await confirmationPage.isOrderSuccessMsgDisplayed();

    expect(isVisible).toBeTruthy();

    const orderId =
        await confirmationPage.getOrderId();

    await confirmationPage.clickOrdersPage();

    const ordersPage =
        poManager.getOrdersPage();

    await ordersPage.clickViewBtnOfOrderId(orderId);

});