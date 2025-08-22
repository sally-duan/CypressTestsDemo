const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "669hfc",
  e2e: {
    baseUrl: "https://example.cypress.io",
    // experimentalOriginDependencies: true,
    experimentalSessionAndOrigin: true,
    specPattern: [
      "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
      "cypress/e2e/**/*.js",
      "cypress/APITesting/**/*.cy.js",
    ],
    supportFile: "cypress/support/e2e.js",
    setupNodeEvents(on, config) {
      //
    },
    // specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
    excludeSpecPattern: "cypress/e2e/other/*.js",
    chromeWebSecurity: false,
    defaultCommandTimeout: 10000,
    trashAssetsBeforeRuns: true,
    video: false,
    videoUploadOnPasses: false,
    viewportHeight: 1080,
    viewportWidth: 1920,
    pageLoadTimeout: 120000,
    reporter: "cypress-multi-reporters",
    reporterOptions: {
      configFile: "reporter-config.json",
    },

    retries: {
      runMode: 0,
      openMode: 1,
    },
  },
});
