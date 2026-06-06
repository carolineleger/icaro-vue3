const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'pxiqxh',
  e2e: {
    setupNodeEvents(_on, _config) {
      // implement node event listeners here
    },
  },

  component: {
    devServer: {
      framework: "vue-cli",
      bundler: "webpack",
    },
  },
});
