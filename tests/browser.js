import { chromium, webkit, firefox } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";

fs.mkdirSync("qa-output", { recursive: true });
const errors = [];
const base = "http://127.0.0.1:4173";
if (!process.argv.includes("--touch")) {
  const browser = await chromium.launch({
    executablePath: fs.existsSync(chromium.executablePath())
      ? undefined
      : chromium.executablePath().replace("1260", "1259"),
    args: ["--disable-webgl"],
  });

  const page = await browser.newPage({
    baseURL: base,
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(4500);

  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  await page.addInitScript(() => {
    window.cls = 0;
    new PerformanceObserver((list) =>
      list.getEntries().forEach((e) => {
        if (!e.hadRecentInput) window.cls += e.value;
      }),
    ).observe({ type: "layout-shift", buffered: true });
  });
  async function check(path, w, h, snap = "") {
    await page.setViewportSize({ width: w, height: h });
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(100);
    if (snap) await page.screenshot({ path: "qa-output/" + snap + ".png" });
    const dims = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      window.cls,
    ]);
    if (dims[0] > w) errors.push([path, w, dims]);
    if (snap) console.log(path, w, dims);
  }
  await check("/az", 1440, 900, "desktop");
  await check("/az", 390, 844, "mobile");
  console.log(errors);
  const $ = (s) => page.locator(s);
  const click = (s) => $(s).first().click();
  for (const [w, h] of [
    [320, 720],
    [360, 800],
    [430, 910],
    [768, 1024],
    [834, 1112],
    [844, 390],
    [1024, 768],
    [1280, 800],
    [1920, 1080],
  ]) {
    await check("/az", w, h, "home-" + w);
    await check("/ru", w, h, "ru-" + w);
  }
  for (const [path, name] of [
    ["/en/products", "catalog"],
    ["/az/products/hinged-systems/bm-83", "detail"],
    ["/ru/products/roof-skylights", "empty"],
    ["/en/technical", "technical"],
    ["/en/applications", "building"],
    ["/en/contact", "contact"],
    ["/en/about", "about"],
    ["/ru/privacy", "privacy"],
    ["/en", "home"],
  ]) {
    for (const width of [320, 1280]) {
      await check(path, width, 850, name + width);
      if (width === 320 || name === "home") {
        await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
        const violations = await page.evaluate(async () =>
          (
            await window.axe.run(document, {
              runOnly: {
                type: "tag",
                values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
              },
            })
          ).violations.map((v) => [
            v.id,
            v.nodes.map((n) => n.target[0]).slice(0, 4),
          ]),
        );
        if (violations.length) errors.push({ name, width, violations });
      }
    }
  }
  console.log("layout + axe", JSON.stringify(errors));
  await page.keyboard.press("Tab");
  assert(await $(".skip").evaluate((el) => el.matches(":focus-visible")));
  await page.keyboard.press("Enter");
  await click(".controls button:nth-child(2)");
  assert.match(await $(".sceneLink").innerText(), /Curtain wall/);
  await page.keyboard.press("ArrowRight");
  assert.match(await $(".sceneLink").innerText(), /Office partitions/);
  await click(".controls button:nth-child(2)");
  await click("[data-trigger=families]");
  assert.equal(await $(".mega a").count(), 6);
  await page.keyboard.press("Escape");
  await click("[data-trigger=languages]");
  await click(".langs a[lang=ru]");
  await page.waitForURL("**/ru");
  await page.setViewportSize({ width: 390, height: 844 });
  await click(".hamburger");
  await click(".mega a");
  await page.waitForURL("**/hinged-systems");
  assert.equal(await $(".rows li").count(), 8);
  await page.goto("/en/products");
  await $("#search").fill("bm83");
  assert.equal(await $(".rows li").count(), 1);
  await $("#search").fill("nonsense");
  assert.equal(await $(".rows li").count(), 0);
  await click(".filters button");
  for (const [i, n] of [8, 6, 6, 3, 0, 0].entries()) {
    await $(".filters select").selectOption(String(i));
    assert.equal(await $(".rows li").count(), n);
  }
  await click("summary");
  await click("details button:last-of-type");
  assert.equal(await $(".rows li").count(), 1);
  await click(".filters button");
  await click(".rows li input");
  await click(".rows li:nth-child(2) input");
  await click(".tray .gold");
  assert((await $("tbody tr").count()) > 6);
  assert.match(await $("tbody").innerText(), /66 mm/);
  assert.match(await $("tbody").innerText(), /56 mm/);
  await page.keyboard.press("Escape");
  await click(".rows li:nth-child(3) input");
  assert.equal(await $(".rows input:disabled").count(), 20);
  await page.reload();
  await page.waitForSelector(".tray");
  assert.equal(await $(".rows input:checked").count(), 3);
  await click(".rows li a");
  await click(".zoom button:last-child");
  assert.match(await $(".product .zoom").innerText(), /150%/);
  assert.equal(await $(".product .pin:visible").count(), 1);
  await click(".product .parts button:last-child");
  await click(".product .split a.button");
  await page.waitForURL("**/contact?product=*");
  await click("[data-trigger=languages]");
  await click(".langs a[lang=az]");
  await page.waitForURL("**/az/contact?product=*");
  await click(".advance");
  assert(await $("form").evaluate((f) => !f.checkValidity()));
  await click('input[value="residential"]');
  await click(".advance");
  assert.equal(await $("select[name=product]").inputValue(), "hinged-bm-83");
  await click(".advance");
  await $("input[name=width]").fill("-1");
  await $("textarea").fill("QA sample");
  await click(".advance");
  assert(await $("form").evaluate((f) => !f.checkValidity()));
  await $("input[name=width]").fill("1400");
  await click(".advance");
  await $("input[name=name]").fill("QA sample");
  await $("input[name=method]").fill("not valid");
  await click(".advance");
  assert(await $("#validation").innerText());
  await $("input[name=method]").fill("qa@example.test");
  await click(".advance");
  const mail = new URL(await $("form a").first().getAttribute("href"));
  assert.equal(mail.protocol, "mailto:");
  assert.match(mail.searchParams.get("body"), /1400/);
  await page.context().setOffline(true);
  const downloading = page.waitForEvent("download");
  await click("fieldset button");
  const file = await downloading;
  assert.match(fs.readFileSync(await file.path(), "utf8"), /hinged-bm-83/);
  await page.context().setOffline(false);
  await page.goto("/en/applications");
  for (const btn of await $(".choices button").all()) {
    await btn.focus();
    await page.keyboard.press("Space");
    assert.equal(await btn.getAttribute("aria-pressed"), "true");
  }
  assert.match(await $(".selection a").first().getAttribute("href"), /gunes/);
  await click(".model .overview");
  for (const btn of await $(".model .pin").all()) {
    await btn.click();
    assert.equal(await btn.getAttribute("aria-pressed"), "true");
    await click(".model .overview");
  }
  await page.goto("/en/technical");
  await click(".launch");
  await $(".anatomy [role=alert]").waitFor();
  for (const btn of await $(".anatomy .parts button").all()) {
    await btn.click();
    assert.equal(await btn.getAttribute("aria-pressed"), "true");
  }
  await page.goto("/en/products/hinged-systems/bm-83");
  console.log((await $("main").ariaSnapshot()).slice(0, 460));
  console.log("flows passed", JSON.stringify(errors));
  assert.deepEqual(errors, []);
  const map = fs
    .readFileSync("engineering/route-map.csv", "utf8")
    .trim()
    .split("\n")
    .slice(1);
  for (const line of map) {
    const [old, , to, code] = line.split(",");
    const r = await fetch(base + old, { redirect: "manual" });
    assert.equal(r.status, +code, old);
    if (+code === 301) assert.equal(r.headers.get("location"), to);
    await r.arrayBuffer();
  }
  assert.equal((await fetch(base + "/en/missing")).status, 404);
  assert.equal(
    (await fetch(base + "/en/contact", { method: "POST" })).status,
    405,
  );
  const { routes } = JSON.parse(fs.readFileSync("dist/routes.json"));
  for (const path of Object.keys(routes)) {
    const response = await fetch(base + path);
    assert.equal(response.status, path.endsWith("/lost") ? 404 : 200, path);
    assert.match(await response.text(), /<h1>/);
  }
  console.log(
    "HTTP status and destination checks passed",
    map.length,
    Object.keys(routes).length,
  );
  await check("/en", 1280, 920);
  await page.evaluate(() => (document.body.style.zoom = "200%"));
  assert.equal(
    await page.evaluate(() => document.documentElement.scrollWidth),
    1280,
  );
  const network = await page.context().newCDPSession(page);
  await network.send("Network.enable");
  await network.send("Network.setCacheDisabled", { cacheDisabled: true });
  await network.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 80,
    downloadThroughput: 400000,
    uploadThroughput: 200000,
  });
  await check("/az", 390, 844, "slow");
  console.log(
    "lab load, CLS",
    await page.evaluate(() => [
      performance.getEntriesByType("navigation")[0].loadEventEnd,
      window.cls,
    ]),
  );
  const fail = await browser.newPage({ baseURL: base });
  await fail.route("**/media/bm-83.webp", (r) => r.fulfill({ status: 500 }));
  await fail.goto("/en/products/hinged-systems/bm-83");
  await fail.getByText("Image unavailable").first().waitFor({ timeout: 3000 });
  assert(await fail.locator("dl").isVisible());
  await browser.close();
}
for (const engine of process.argv.includes("--firefox")
  ? [firefox]
  : [webkit]) {
  const config = {
    baseURL: base,
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  };
  const other = await engine.launch();
  try {
    const p = await other.newPage(config);
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto("/az");
    await p.locator(".controls button").nth(1).tap({ timeout: 5000 });
    assert.match(await p.locator(".sceneLink").innerText(), /fasad/i);
    await p.locator(".hamburger").tap();
    await p.locator(".mega a").first().tap({ timeout: 3500 });
    await p.waitForURL("**/hinged-systems", { timeout: 4500 });
    await p.locator("[data-trigger=languages]").tap({ timeout: 4000 });
    await p.locator('.langs a[lang="en"]').tap({ timeout: 4000 });
    await p.waitForURL("**/en/products/hinged-systems", { timeout: 4500 });
    await p.locator(".rows a").first().tap({ timeout: 4000 });
    await p.locator(".product .pin").last().tap({ timeout: 4000 });
    assert.match(await p.locator(".product .zoom").innerText(), /200%/);
    console.log(
      engine.name(),
      "touch menu, carousel, locale, category and product zoom passed",
    );
  } finally {
    await other.close();
  }
}
assert.deepEqual(errors, []);
