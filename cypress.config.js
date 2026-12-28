const { defineConfig } = require("cypress");
const {allureCypress} = require("allure-cypress/reporter");

module.exports = defineConfig({
  expose:{
    apiUrl:'https://restful-booker.herokuapp.com',
  },
  env:{
    device: 'web',
    apiUser: 'admin',
    apiPass: 'password123',
    uiUser: 'standard_user',
    uiPass: 'secret_sauce'
  },
  retries: {
    runMode: 1,
    openMode: 0
  },
  viewportWidth: 1266,
  viewportHeight: 768,
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    setupNodeEvents: function (on, config) {
      allureCypress(on, config, {
        resultsDir: "allure-results",
      })
      switch (config.env.device) {
        case 'mob':
          config.viewportWidth = 360
          config.viewportHeight = 780
          break
        case 'web':
          break
        default:
          throw new Error('Unsupported device. Use mob or web.')
      }

      return config
    }
  },
});
