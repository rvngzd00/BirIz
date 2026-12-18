import { createServer } from "node:http";
import { readFileSync, createReadStream, existsSync, statSync } from "node:fs";
import { extname } from "node:path";
const { routes, redirects } = JSON.parse(readFileSync("dist/routes.json"));
const types = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain",
  ".xml": "application/xml",
  ".css": "text/css",
  ".js": "text/javascript",
  ".webp": "image/webp",
  ".png": "image/png",
  ".woff2": "font/woff2",
};
createServer((req, res) => {
  if (!["GET", "HEAD"].includes(req.method)) {
    res.writeHead(405).end();
    return;
  }
  let url;
  try {
    url = new URL(req.url, "http://localhost");
  } catch {
    res.writeHead(400).end();
    return;
  }
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const key =
    ["category", "page"]
      .map((k) => path + "?" + k + "=" + url.searchParams.get(k))
      .find((k) => Object.hasOwn(redirects, k)) || path;
  const gone = redirects[key] === null;
  if (redirects[key]) {
    res
      .writeHead(301, {
        Location: redirects[key] + (key === path ? url.search : ""),
      })
      .end();
    return;
  }
  if (path === "/favicon.ico") {
    res.writeHead(204).end();
    return;
  }
  const asset =
    /^\/(?:assets|media)\/[\w.-]+$/.test(path) ||
    ["/robots.txt", "/sitemap.xml"].includes(path);
  let file = asset ? path : routes[path],
    status = 200;
  if (
    !file ||
    path.endsWith("/lost") ||
    !existsSync("dist" + file) ||
    !statSync("dist" + file).isFile()
  ) {
    file = routes[(path.match(/^\/(?:en|ru|az)\b/)?.[0] || "/az") + "/lost"];
    status = gone ? 410 : 404;
  }
  res.writeHead(status, {
    "Content-Type": types[extname(file)] || "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": file.startsWith("/assets/")
      ? "public,max-age=31536000,immutable"
      : "no-cache",
  });
  createReadStream("dist" + file).pipe(res);
}).listen(Number(process.env.PORT || 4173), "127.0.0.1", () =>
  console.log("BİRİZ http://127.0.0.1:" + (process.env.PORT || 4173)),
);
