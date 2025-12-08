const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    viewportWidth: 720,
    viewportHeight: 720,

    setupNodeEvents(on, config) {
      // plugin setup
    
    },
  },
});
















