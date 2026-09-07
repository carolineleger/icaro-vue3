import AboutSection from "../components/AboutSection.vue";

describe("<AboutSection />", () => {
  it("renders CV download links and the intro heading", () => {
    cy.mount(AboutSection);
    cy.get("a.cy-CV").should("have.length", 2).each(($a) => {
      cy.wrap($a).should("have.attr", "href", "CV.pdf");
      cy.wrap($a).should("have.attr", "target", "_blank");
    });
    cy.get("h2").should(
      "contain.text",
      "I'm also a senior front-end developer and team lead"
    );
  });
});
