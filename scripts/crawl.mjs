import { writeFileSync } from "node:fs";
const base = "https://biriz.az";
const seen = new Set(),
  pages = {};
const pending = ["/az", "/en", "/ru", "/robots.txt", "/sitemap.xml"];
async function inspect(path) {
  try {
    const r = await fetch(base + path, {
      signal: AbortSignal.timeout(18000),
      redirect: "manual",
    });
    const source = await r.text();
    const links = [
      ...source.matchAll(/(?:<a\s[^>]*?href=["']|<loc>)([^"'<]+)/gi),
    ]
      .map((m) => new URL(m[1].replaceAll("&amp;", "&"), base + path))
      .filter(
        (u) =>
          u.origin === base &&
          /^\/(az|en|ru)(\/|$)/.test(u.pathname) &&
          (!u.search || /^\?(category|page)=/.test(u.search)),
      )
      .map((u) => u.pathname + u.search);
    for (const l of links) if (!seen.has(l)) pending.push(l);
    pages[path] = {
      status: r.status,
      title: source.match(/<title>([^<]+)/i)?.[1]?.trim(),
      location: r.headers.get("location") ?? undefined,
      files: [
        ...new Set(
          source.match(/[^\s"']+\.(?:glb|gltf|obj|fbx|dwg|pdf|ifc)\b/gi),
        ),
      ],
    };
  } catch (e) {
    pages[path] = { error: e.message };
  }
}
while (pending.length && seen.size < 230) {
  const batch = [...new Set(pending)].filter((p) => !seen.has(p)).slice(0, 4);
  if (!batch.length) break;
  batch.forEach((p) => seen.add(p));
  await Promise.all(batch.map(inspect));
  writeFileSync("research/live-routes.json", JSON.stringify(pages, null, 2));
  await new Promise((r) => setTimeout(r, 200));
}
console.log(seen.size);
