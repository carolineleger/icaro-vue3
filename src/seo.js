import { portfolio } from "./assets/data/portfolio";

export const SITE_URL = "https://dev.carolineleger.com";

export const DEFAULT_META = {
  title:
    "Caroline Leger — Senior Front-End Developer & Team Lead (React, Next.js, Vue) | Brisbane",
  description:
    "Caroline Leger is a senior front-end developer and team lead in Brisbane, Australia, with 10+ years of experience in React, Next.js, TypeScript, Vue, headless CMS, accessibility (WCAG) and web performance. Website Lead at Mable.",
};

function setTag(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

export function setPageMeta({ title, description, path }) {
  const url = SITE_URL + path;
  document.title = title;
  setTag('meta[name="description"]', "content", description);
  setTag('link[rel="canonical"]', "href", url);
  setTag('meta[property="og:url"]', "content", url);
  setTag('meta[property="og:title"]', "content", title);
  setTag('meta[property="og:description"]', "content", description);
  setTag('meta[name="twitter:title"]', "content", title);
  setTag('meta[name="twitter:description"]', "content", description);
}

export function metaForRoute(route) {
  if (route.name === "PortfolioDetail") {
    const item = portfolio.find((p) => p.link === route.params.link);
    if (item) {
      return {
        title: `${item.title} — ${item.role} | Caroline Leger`,
        description: item.summary,
        path: `/portfolio/${item.link}`,
      };
    }
  }
  return { ...DEFAULT_META, path: "/" };
}
