import { createRouter, createMemoryHistory } from "vue-router";
import PortfolioPage from "../components/pages/PortfolioPage.vue";
import { portfolio } from "../assets/data/portfolio";

function makeRouter(initialPath) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: "/", component: { template: "<div />" } },
      { path: "/portfolio/:link", component: PortfolioPage, props: true },
      { path: "/:pathMatch(.*)*", redirect: "/" },
    ],
  });
  router.push(initialPath);
  return router;
}

describe("<PortfolioPage />", () => {
  it("renders the matching portfolio item's title", () => {
    const router = makeRouter(`/portfolio/${portfolio[0].link}`);
    router.isReady().then(() => {
      cy.mount(PortfolioPage, { global: { plugins: [router] } });
      cy.get(".portfolio-banner h1").should("have.text", portfolio[0].title);
    });
  });

  it("redirects home when the link does not match any portfolio item", () => {
    const router = makeRouter("/portfolio/does-not-exist");
    router.isReady().then(() => {
      cy.mount(PortfolioPage, { global: { plugins: [router] } });
      cy.wrap(router).its("currentRoute.value.path").should("eq", "/");
    });
  });
});
