import { createStore } from "vuex";
import HeaderSection from "../components/HeaderSection.vue";

function makeStore() {
  return createStore({
    state: { loaded: false },
    mutations: {
      imageLoaded(state) {
        state.loaded = true;
      },
    },
  });
}

describe("<HeaderSection />", () => {
  it("renders the parallax scene with 3 layers", () => {
    cy.mount(HeaderSection, { global: { plugins: [makeStore()] } });
    cy.get("#scene").should("exist");
    cy.get("#scene > .layer").should("have.length", 3);
    cy.get("#scene img").should("have.length", 4);
  });
});
