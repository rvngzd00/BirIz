import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { families, productPath, locales } from "../src/routes.js";
const read = (p) => fs.readFileSync(p, "utf8");
const { routes, redirects } = JSON.parse(read("dist/routes.json"));
const products = JSON.parse(read("generated/catalogue.json"));
const evidence = JSON.parse(read("research/product-catalog.json")).products;
test("catalogue and quarantine", () => {
  assert.equal(products.length, 23);
  assert.deepEqual(
    families.map((_, n) => products.filter((p) => p.family === n).length),
    [8, 6, 6, 3, 0, 0],
  );
  for (const p of products) {
    const row = evidence.find((s) => s.id === p.id);
    assert.equal(p.name, row.name);
    assert(
      !Object.keys(p.facts).some((k) =>
        /Uf|weight|performance|glass_thickness/.test(k),
      ),
    );
    if (/^(es-45|bg-50|bg50-steel|bk-77)/.test(p.slug))
      assert.deepEqual(p.facts, {});
    for (const [k, v] of Object.entries(p.facts))
      if (v !== true && k !== "double")
        assert.equal(
          v,
          row.specifications[k] + (k.endsWith("_mm") ? " mm" : ""),
        );
  }
});
test("all pages have localized metadata, structured data, internal links and safe preview policy", () => {
  assert.equal(Object.keys(routes).length, 120);
  for (const [path, file] of Object.entries(routes)) {
    const html = read("dist" + file);
    assert(html.includes('lang="' + path.slice(1, 3) + '"'));
    assert.equal(html.match(/<h1>/g)?.length, 1, path);
    assert(
      html.includes('rel="canonical" href="https://biriz.az' + path + '"'),
    );
    assert(html.includes('name="description" content="'));
    assert(html.includes('property="og:title"'));
    assert(html.includes("noindex,follow"));
    assert(
      !html.match(
        /hreflang|wa\.me|Your App Name|undefined|1,100|880012|994702|[Ll]orem ipsum/,
      ),
    );
    const schema = JSON.parse(html.match(/ld\+json">(.+?)<\/script>/)[1]);
    assert.equal(schema.url, "https://biriz.az" + path);
    for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      const to = href.split(/[?#]/)[0];
      assert(routes[to] || fs.existsSync("dist" + to), path + " -> " + to);
    }
  }
  assert(!read("dist/sitemap.xml").includes("<loc>"));
  assert.match(read("dist/robots.txt"), /Allow: \//);
});
test("69 detail pages have exact locale redirects and IDs", () => {
  const crawl = JSON.parse(read("research/live-routes.json"));
  for (const lang of locales)
    for (const item of products) {
      const path = "/" + lang + productPath(item),
        old = "/" + lang + "/product-details/" + item.slug;
      assert.equal(crawl[old].status, 200);
      assert.equal(redirects[old], path);
      const html = read("dist" + routes[path]);
      assert(html.includes('"identifier":"' + item.id + '"'));
      assert(html.includes("contact?product=" + item.id));
      assert(!html.includes("<p></p>"));
      assert(!html.includes('"offers"'));
    }
});

test("every catalogue illustration has a source and matching main and thumbnail assets", () => {
  const manifest = JSON.parse(read("assets/profile-sources.json"));
  assert.equal(manifest.length, 23);
  for (const p of products) {
    const original = manifest.find((entry) => entry.slug === p.slug);
    assert.match(original.src, /^https:\/\/biriz\.az\/storage\//);
    assert.equal(original.sha256.length, 64);
    for (const variant of ["", "-thumb"]) {
      assert(
        fs.statSync("dist/media/" + p.slug + variant + ".webp").size > 1000,
      );
    }
    const source = evidence.find((row) => row.id === p.id);
    if (/^(es-45|bg-50|bg50-steel|bk-77)/.test(p.slug))
      assert.deepEqual(p.observations, {});
    for (const [key, value] of Object.entries(p.observations)) {
      assert.doesNotMatch(key, /Uf|performance|weight/);
      if (key === "opening")
        assert(
          source.specifications.type || source.specifications.opening_options,
        );
      else
        assert.equal(
          source.specifications[key].replaceAll(" or ", " / ") + " mm",
          value,
        );
    }
  }
});

test("locale keys and values are complete", () => {
  const lines = read("src/copy.js").split("\x60")[1].trim().split("\n");
  const seen = new Set();
  for (const line of lines) {
    const [key, ...values] = line.split("|");
    assert(!seen.has(key), key);
    assert.equal(values.length, 3, key);
    assert(
      values.every((value) => value.trim().length),
      key,
    );
    seen.add(key);
  }
});
