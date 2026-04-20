// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// require('dotenv').config({ path: require('path').resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: 1,
  /* Opt out of parallel tests on CI. */
  workers: 3,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  timeout : 40*1000,
 
  expect:{
    timeout: 6*1000,
  },
  projects: [

    {
      name: 'Chrome',

      use: {
        browserName: 'chromium',
        ...devices['iPhone 14 Pro'],
        //ssl certification
        ignoreHttpErros: true,
        permissions:['geolocation'],
        headless: false,
        trace: 'on',
        screenshot: 'on',
      }

    },

    {
      name: 'Safari',

      use: {
        browserName: 'webkit',
        viewport:{width:720,height:720},
        headless: false,
        trace: 'on',
        screenshot: 'on',
      }

    },
    {
       name: 'Chrome2',

      use: {
        browserName: 'chromium',
        ignoreHttpErros: true,
        permissions:['geolocation'],
        headless: false,
        trace: 'on',
        screenshot: 'on',
        video:'retain-on-failure'
      }
    }

  ]


  

 

   
});
module.exports = config;

