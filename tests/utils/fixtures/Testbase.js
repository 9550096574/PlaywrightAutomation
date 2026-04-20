const base = require("@playwright/test");

exports.customTest = base.test.extend({

  testDataOrder: async ({}, use) => {

    const data = {
      email: "veeru@gmail.com",
      password: "Veeru@123",
      productName: "ZARA COAT 3"
    };

    await use(data);

  }

});