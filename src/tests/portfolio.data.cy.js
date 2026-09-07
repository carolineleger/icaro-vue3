import { portfolio } from "../assets/data/portfolio";

describe("portfolio data", () => {
  it("every entry has required non-empty fields", () => {
    portfolio.forEach((item) => {
      expect(item.title, "title").to.be.a("string").and.not.be.empty;
      expect(item.description, "description").to.be.a("string").and.not.be
        .empty;
      expect(item.link, "link").to.be.a("string").and.not.be.empty;
      expect(item.thumbnail, "thumbnail").to.be.a("string").and.not.be.empty;
    });
  });

  it("has unique links", () => {
    const links = portfolio.map((i) => i.link);
    expect(new Set(links).size).to.eq(links.length);
  });

  it("link values match the /portfolio/:link route pattern (url-safe slug)", () => {
    portfolio.forEach((item) => {
      expect(item.link).to.match(/^[a-z0-9-]+$/);
    });
  });
});
