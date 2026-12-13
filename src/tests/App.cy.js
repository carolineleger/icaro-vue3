import { h } from "vue";
import { createRouter, createMemoryHistory } from "vue-router";
import App from "../App.vue";

function makeRouter() {
  return createRouter({
    history: createMemoryHistory(),
    // Render function, not a template string: the runtime-only Vue build can't compile templates.
    routes: [{ path: "/", component: { render: () => h("div", { class: "home-stub" }) } }],
  });
}

describe("<App />", () => {
  it("renders the current route via router-view", () => {
    cy.mount(App, { global: { plugins: [makeRouter()] } });
    cy.get(".full").should("exist");
    cy.get(".home-stub").should("exist");
  });
});
