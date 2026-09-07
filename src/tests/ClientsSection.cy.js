import ClientsSection from "../components/ClientsSection.vue";

describe("<ClientsSection />", () => {
  it("renders exactly 16 client logos", () => {
    cy.mount(ClientsSection);
    cy.get(".logo").should("have.length", 16);
    cy.get(".logo img").should("have.length", 16);
  });
});
