const { LoginPage } = require("../pages/LoginPage");
const { DashboardPage } = require("../pages/DashboardPage");
const { CheckOutPage } = require("../pages/CheckOutPage");
const { PlaceOrder } = require("../pages/PlaceOrder");
const { ConfirmationPage } = require("../pages/ConfirmationPage");
const { OrdersPage } = require("../pages/OrdersPage");

class POManager {

    constructor(page) {

        this.page = page;

    }

    getLoginPage() {

        return new LoginPage(this.page);

    }

    getDashboardPage() {

        return new DashboardPage(this.page);

    }

    getCheckOutPage() {

        return new CheckOutPage(this.page);

    }

    getPlaceOrderPage() {

        return new PlaceOrder(this.page);

    }

    getConfirmationPage() {

        return new ConfirmationPage(this.page);

    }

    getOrdersPage() {

        return new OrdersPage(this.page);

    }

}

module.exports = { POManager };