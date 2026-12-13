import AboutSection from "../components/AboutSection.vue";

describe("<AboutSection />", () => {
  it("renders CV download links and the intro heading", () => {
    cy.mount(AboutSection);
    cy.get("a.cy-CV").should("have.length", 2).each(($a) => {
      cy.wrap($a).should("have.attr", "href", "CV.pdf");
      cy.wrap($a).should("have.attr", "target", "_blank");
    });
    cy.get("h1")
      .should("have.length", 1)
      .and("contain.text", "Caroline Leger")
      .and("contain.text", "senior front-end developer and team lead");
  });
});
