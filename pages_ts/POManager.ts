import { Page } from '@playwright/test';
import { LoginPage } from '../pages_ts/LoginPage';
import { DashboardPage } from '../pages_ts/DashboardPage';
import { CheckOutPage } from '../pages_ts/CheckOutPage';
import { PlaceOrder } from '../pages_ts/PlaceOrder';
import { ConfirmationPage } from '../pages_ts/ConfirmationPage';
import { OrdersPage } from '../pages_ts/OrdersPage';

export class POManager {

    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    getLoginPage(): LoginPage {
        return new LoginPage(this.page);
    }

    getDashboardPage(): DashboardPage {
        return new DashboardPage(this.page);
    }

    getCheckOutPage(): CheckOutPage {
        return new CheckOutPage(this.page);
    }

    getPlaceOrderPage(): PlaceOrder {
        return new PlaceOrder(this.page);
    }

    getConfirmationPage(): ConfirmationPage {
        return  new ConfirmationPage(this.page);
    }

    getOrdersPage(): OrdersPage {
        return new OrdersPage(this.page);
    }

}