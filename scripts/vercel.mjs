import {
  cpSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { locales } from "../src/routes.js";

// Vercel Build Output API v3. Only publish the prerendered pages and public files.
const output = ".vercel/output";
const files = output + "/static";
const { routes: pages, redirects } = JSON.parse(
  readFileSync("dist/routes.json"),
);
rmSync(output, { recursive: true, force: true });
mkdirSync(files, { recursive: true });
for (const name of ["assets", "media", "robots.txt", "sitemap.xml"]) {
  cpSync("dist/" + name, files + "/" + name, { recursive: true });
}
for (const file of Object.values(pages)) cpSync("dist" + file, files + file);

const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function match(path) {
  return path === "/" ? "^/$" : "^" + escape(path) + "/*$";
}
const errorPage = (lang, status) => ({
  dest: pages["/" + lang + "/lost"],
  status,
});
const routes = [
  {
    src: "^/.*$",
    methods: ["POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    status: 405,
  },
  { src: "^/favicon\\.ico$", status: 204 },
  {
    src: "^/((?:assets|media)/[\\w.-]+|robots\\.txt|sitemap\\.xml)$",
    dest: "/$1",
    check: true,
  },
];
// Match legacy query parameters before the normal catalogue page.
for (const [from, to] of Object.entries(redirects)) {
  const { pathname, searchParams } = new URL(from, "https://biriz.az");
  const rule = { src: match(pathname) };
  if (searchParams.size) {
    rule.has = Array.from(searchParams, ([key, value]) => ({
      type: "query",
      key,
      value: "^" + escape(value) + "$",
    }));
  }
  routes.push({
    ...rule,
    ...(to
      ? { status: 301, headers: { Location: to } }
      : errorPage(pathname.slice(1, 3), 410)),
  });
}
for (const [path, dest] of Object.entries(pages)) {
  routes.push({
    src: match(path),
    dest,
    ...(path.endsWith("/lost") && { status: 404 }),
  });
}
for (const lang of locales) {
  routes.push({ src: "^/" + lang + "(?:/.*)?$", ...errorPage(lang, 404) });
}
routes.push({ src: "^/.*$", ...errorPage("az", 404) });
writeFileSync(
  output + "/config.json",
  JSON.stringify({ version: 3, routes }, null, 2),
);
console.log("Vercel static preview built in", output);
