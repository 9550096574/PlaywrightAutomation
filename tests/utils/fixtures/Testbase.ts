import { test as base } from '@playwright/test';

export interface TestDataOrder {
  email: string;
  password: string;
  productName: string;
}

export const customTest = base.extend<{
  testDataOrder: TestDataOrder;
}>({

  testDataOrder: async ({}, use) => {

    const data: TestDataOrder = {
      email: "veeru@gmail.com",
      password: "Veeru@123",
      productName: "ZARA COAT 3"
    };

    await use(data);

  }

});