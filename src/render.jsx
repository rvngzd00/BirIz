import React from "react";
import { renderToString } from "react-dom/server";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { App } from "./App";
import { getPage } from "./shared";
import { sections, locales, families, familyPath, productPath } from "./routes";
import catalog from "../generated/catalogue.json";
import crawl from "../research/live-routes.json";
import reviews from "../engineering/approvals.json";

const origin = new URL(process.env.PUBLIC_SITE_URL || "https://biriz.az")
  .origin;
const template = readFileSync("dist/index.html", "utf8");
const variants = [
  ...sections.map((s) => (s ? "/" + s : "")),
  ...families.map((_, n) => familyPath(n)),
  ...catalog.map(productPath),
  "/lost",
];
const routes = {},
  index = [],
  redirects = {};
const approved = (path) =>
  reviews[path]?.status === "approved" &&
  reviews[path]?.reviewedBy &&
  reviews[path]?.reviewedAt &&
  !/\/(faq|insights|terms|privacy|lost|roof-skylights|railings)$/.test(path);
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
for (const lang of locales)
  for (const variant of variants) {
    const path = "/" + lang + variant;
    const { title, t, page, item, family } = getPage(path);
    const home = page === "home",
      heading = home ? t.hero.replace("~", " ") : title;
    const description = home
      ? t.intro
      : [
          title,
          item
            ? t["c" + family] +
              " · " +
              t["z" + (item.slug === "gunes-qirici-sistemleri" ? 6 : family)]
            : page === "faq"
              ? t.aCompare
              : ["privacy", "terms", "insights"].includes(page)
                ? t.pending
                : page === "contact"
                  ? t.notice
                  : t.story,
        ].join(" · ");
    const url = origin + path;
    const schema = {
      "@context": "https://schema.org",
      "@type": item ? "Product" : "WebPage",
      name: heading,
      url,
      description,
      ...(item
        ? { category: t["c" + family], identifier: item.id }
        : { inLanguage: lang }),
    };
    const related = locales.filter((l) => approved("/" + l + variant));
    const visible = approved(path);
    if (visible) index.push(url);
    const meta = `<title>${esc(heading)} | BİRİZ</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${visible ? "index,follow" : "noindex,follow"}">
<link rel="canonical" href="${url}">
${visible && related.length > 1 ? related.map((l) => '<link rel="alternate" hreflang="' + l + '" href="' + origin + "/" + l + variant + '">').join("") : ""}
<meta property="og:url" content="${url}"><meta property="og:type" content="website">
<meta property="og:title" content="${esc(heading)} | BİRİZ">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${origin}/media/${item?.slug || "villa"}.webp">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>`;
    const doc = template
      .replace('lang="az"', 'lang="' + lang + '" data-path="' + path + '"')
      .replace("<!--meta-->", meta)
      .replace("<!--app-->", () => renderToString(<App path={path} />));
    mkdirSync("dist" + path, { recursive: true });
    writeFileSync("dist" + path + "/index.html", doc);
    routes[path] = path + "/index.html";
  }
const cats = [
  "menteseli-sistemler",
  "asma-fasad",
  "surme-sistemler",
  "ofis-bolme-sistemleri",
  "dam-isiqligi",
  "meheccer",
];
const rows = ["legacy_path,live_http,new_path,status"];
for (const path of ["/", ...Object.keys(crawl).sort()]) {
  const l = path.slice(0, 3);
  const sub = path.slice(3);
  let to = path;
  if (path === "/") to = "/az";
  else if (sub.startsWith("/product-details/"))
    to = l + productPath(catalog.find((p) => p.slug === sub.split("/").pop()));
  else if (sub.startsWith("/products?category="))
    to = l + familyPath(cats.indexOf(sub.split("=")[1]));
  else if (sub.startsWith("/products?page=")) to = l + "/products";
  else if (sub.startsWith("/blog")) to = null;
  else if (sub === "/index.html") to = l;
  else if (sub === "/pages/privacy-policy") to = l + "/privacy";
  else if (sub === "/pages/terms-and-conditions") to = l + "/terms";
  if (to !== path) {
    if (to && !routes[to]) throw Error(path);
    redirects[path] = to;
  }
  rows.push(
    [
      path,
      crawl[path]?.status || "",
      to || "",
      to === path ? 200 : to ? 301 : 410,
    ].join(","),
  );
}
writeFileSync("engineering/route-map.csv", rows.join("\n") + "\n");
writeFileSync("dist/routes.json", JSON.stringify({ routes, redirects }));
writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\n" +
    (index.length ? "Sitemap: " + origin + "/sitemap.xml\n" : ""),
);
writeFileSync(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    index.map((url) => "<url><loc>" + url + "</loc></url>").join("") +
    "</urlset>",
);
console.log(
  Object.keys(routes).length,
  "rendered pages,",
  index.length,
  "approved for indexing",
);
