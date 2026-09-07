import { createRouter, createMemoryHistory } from "vue-router";
import PortfolioSection from "../components/PortfolioSection.vue";
import { portfolio } from "../assets/data/portfolio";

function makeRouter() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: "/", component: { template: "<div />" } },
      { path: "/portfolio/:link", component: { template: "<div />" } },
    ],
  });
}

describe("<PortfolioSection />", () => {
  it("renders one item per portfolio entry", () => {
    cy.mount(PortfolioSection, { global: { plugins: [makeRouter()] } });
    cy.get(".item").should("have.length", portfolio.length);
    cy.get(".item .title").first().should("have.text", portfolio[0].title);
  });

  it("navigates to the portfolio detail route on card click", () => {
    const router = makeRouter();
    cy.mount(PortfolioSection, { global: { plugins: [router] } });
    cy.get(".item .card").first().click();
    cy.wrap(router)
      .its("currentRoute.value.path")
      .should("eq", `/portfolio/${portfolio[0].link}`);
  });
});
