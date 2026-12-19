import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
const output = ".vercel/output/";
const read = (path) => readFileSync(path, "utf8");
const { version, routes } = JSON.parse(read(output + "config.json"));
assert.equal(version, 3);
function resolve(path, method = "GET") {
  const url = new URL(path, "https://biriz.az");
  for (const rule of routes) {
    const match = new RegExp(rule.src);
    if (
      !match.test(url.pathname) ||
      (rule.methods && !rule.methods.includes(method))
    )
      continue;
    if (
      rule.has?.some(
        ({ key, value }) => !new RegExp(value).test(url.searchParams.get(key)),
      )
    )
      continue;
    const dest = rule.dest && url.pathname.replace(match, rule.dest);
    if (dest && !existsSync(output + "static" + dest)) {
      if (rule.check) continue;
      assert.fail("Missing " + dest);
    }
    return {
      status: rule.status || 200,
      dest,
      location: rule.headers?.Location,
    };
  }
  assert.fail(path);
}
const rows = read("engineering/route-map.csv").trim().split("\n").slice(1);
for (const row of rows) {
  const [from, , to, status] = row.split(",");
  const result = resolve(from);
  assert.equal(result.status, +status, from);
  if (+status === 301) assert.equal(result.location, to, from);
}
const { routes: pages } = JSON.parse(read("dist/routes.json"));
for (const [path, file] of Object.entries(pages)) {
  const result = resolve(path + "/");
  assert.equal(result.dest, file);
  assert.equal(result.status, path.endsWith("/lost") ? 404 : 200);
}
for (const dir of ["assets", "media"])
  for (const name of readdirSync("dist/" + dir)) {
    const path = "/" + dir + "/" + name;
    assert.equal(resolve(path).dest, path);
  }
for (const lang of ["az", "en", "ru"])
  assert.equal(
    resolve("/" + lang + "/unknown").dest,
    pages["/" + lang + "/lost"],
  );
assert.equal(resolve("/az/products?compare=hinged-bm-83").status, 200);
assert.equal(resolve("/az/contact", "POST").status, 405);
for (const path of [
  "/server.js",
  "/routes.json",
  "/.env",
  "/research/product-catalog.json",
])
  assert.equal(resolve(path).status, 404);
console.log(
  "Passed local Vercel rule checks",
  rows.length,
  "migration URLs,",
  Object.keys(pages).length,
  "pages and static files",
);
