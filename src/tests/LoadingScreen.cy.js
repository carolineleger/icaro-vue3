import LoadingScreen from "../components/LoadingScreen.vue";

describe("<LoadingScreen />", () => {
  it("renders the loader and loading text", () => {
    cy.mount(LoadingScreen);
    cy.get(".loading-screen").should("exist");
    cy.get(".loader").should("exist");
    cy.get(".loading-screen").should("contain.text", "Loading...");
  });
});
