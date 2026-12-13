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
      // The "vue-cli" preset was removed in Cypress 14; reuse Vue CLI's webpack config instead.
      framework: "vue",
      bundler: "webpack",
      webpackConfig: () => require("@vue/cli-service/webpack.config.js"),
    },
  },
});
