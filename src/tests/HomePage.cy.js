import { createStore } from "vuex";
import HomePage from "../components/pages/HomePage.vue";

function makeStore(loaded) {
  return createStore({
    state: { loaded },
    mutations: {
      imageLoaded(state) {
        state.loaded = true;
      },
    },
  });
}

const stubs = {
  HeaderSection: true,
  AboutSection: true,
  PortfolioSection: true,
  ClientsSection: true,
  FooterSection: true,
};

describe("<HomePage />", () => {
  it("shows the loading screen and blocks scroll while not loaded", () => {
    cy.mount(HomePage, { global: { plugins: [makeStore(false)], stubs } });
    cy.get(".loading-screen").should("exist");
    cy.get(".no-scroll").should("exist");
  });

  it("hides the loading screen and allows scroll once loaded", () => {
    cy.mount(HomePage, { global: { plugins: [makeStore(true)], stubs } });
    cy.get(".loading-screen").should("not.exist");
    cy.get(".no-scroll").should("not.exist");
  });
});
