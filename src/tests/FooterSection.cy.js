import FooterSection from "../components/FooterSection.vue";

describe("<FooterSection />", () => {
  it("has correct initial state", () => {
    cy.mount(FooterSection);
    cy.get(".bulle").should("have.class", "none");
    cy.get(".handler").should("not.have.class", "open");
  });

  it("toggles the phone bubble on click", () => {
    cy.mount(FooterSection);
    cy.get(".phone").click();
    cy.get(".handler").should("have.class", "open");
    cy.get(".bulle").should("not.have.class", "none");
  });

  it("has correct tel and mailto links", () => {
    cy.mount(FooterSection);
    cy.get("a.phone-number").should("have.attr", "href", "tel:0421433621");
    cy.get("a.mail-container").should(
      "have.attr",
      "href",
      "mailto:caroline.c.leger@gmail.com"
    );
  });
});
