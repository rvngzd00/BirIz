import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
const executablePath = chromium.executablePath();
const browser = await chromium.launch({
  executablePath: fs.existsSync(executablePath)
    ? executablePath
    : executablePath.replace("1260", "1259"),
  args: ["--enable-unsafe-swiftshader"],
});
const baseURL = "http://127.0.0.1:4173";
const errors = [];
fs.mkdirSync("qa-output", { recursive: true });
try {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 1440, height: 900 },
  });
  page.setDefaultTimeout(5500);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const $ = (s) => page.locator(s);
  const click = (s) => $(s).first().click();
  await page.goto("/az");
  await page.waitForTimeout(1400);
  await page.screenshot({ path: "qa-output/cinema.png" });
  await page.waitForSelector(".scene.facade[aria-hidden=false]", {
    timeout: 10000,
  });
  assert.match(await $("h1").innerText(), /fasad/);
  await click(".player");
  assert.equal(await $(".hero").getAttribute("data-playing"), "false");
  await click(".controls button:nth-child(4)");
  await click(".controls button:nth-child(1)");
  await click(".controls button:nth-child(3)");
  await page.waitForTimeout(1200);
  assert.match(await $("h1").innerText(), /Ofis/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/az");
  await page.evaluate(async () => {
    for (const tag of ["h2", "p"]) {
      const node = document.createElement(tag);
      node.id = "glyph" + tag;
      node.textContent = "Ə ə Ğ ğ İ i I ı Ş ş Ç ç Ö ö Ü ü Окна";
      document.body.appendChild(node);
    }
    document.body.offsetWidth;
    await document.fonts.ready;
  });
  const c = await page.context().newCDPSession(page);
  await c.send("DOM.enable");
  await c.send("CSS.enable");
  const root = (await c.send("DOM.getDocument")).root;
  for (const [selector, expected] of [
    ["#glyphh2", /Onest/],
    ["#glyphp", /Inter/],
  ]) {
    const { nodeId } = await c.send("DOM.querySelector", {
      nodeId: root.nodeId,
      selector,
    });
    const { fonts } = await c.send("CSS.getPlatformFontsForNode", { nodeId });
    assert.equal(fonts.length, 1);
    assert.match(fonts[0].familyName, expected);
    assert(fonts[0].isCustomFont);
  }
  assert.equal(await $(".hero").getAttribute("data-playing"), "false");
  await $('[data-trigger="languages"]').focus();
  await page.keyboard.press("ArrowDown");
  await $(".langs a:focus").waitFor();
  await page.keyboard.press("ArrowDown");
  assert.equal(await $(":focus").getAttribute("lang"), "en");
  await page.keyboard.press("Escape");
  assert.equal(await $(":focus").getAttribute("data-trigger"), "languages");
  console.log(
    "Autoplay, pause, direct selection, reduced motion, actual glyphs and keyboard language menu passed",
  );
  await page.goto("/en/technical");
  assert.equal(await $("canvas").count(), 0);
  await click(".launch");
  await $("canvas").waitFor();
  const shot = async (label) => {
    await page.waitForTimeout(270);
    return $(".webgl").screenshot({ path: "qa-output/" + label + ".png" });
  };
  const assembled = await shot("assembled");
  await click(".lab .gold");
  const exploded = await shot("exploded");
  assert(!assembled.equals(exploded));
  await click(".lab > .parts:last-of-type button:last-child");
  assert.match(await $(".lab p").innerText(), /metal/);
  await click(".lab .zoom button:last-child");
  await click(".lab .zoom button:nth-child(2)");
  await click(".labTop .parts button:nth-child(2)");
  await click(".lab .gold");
  const opened = await shot("opened");
  const rect = await $("canvas").boundingBox();
  await page.mouse.move(rect.x + 55, rect.y + 67);
  await page.mouse.down();
  await page.mouse.move(rect.x + 170, rect.y + 80, { steps: 10 });
  await page.mouse.up();
  assert(!opened.equals(await shot("dragged")));
  await click(".labTop .parts button:last-child");
  const before = await shot("slider-closed");
  await click(".lab .gold");
  assert(!before.equals(await shot("slider-open")));
  await click(".labTop > button:not(.gold)");
  await $("dialog:modal").waitFor();
  await page.keyboard.press("Escape");
  await $(".lab.embedded").waitFor();
  await page.setViewportSize({ width: 390, height: 844 });
  await click(".lab .zoom button:nth-child(2)");
  await shot("small-viewer");
  await click(".lab .text");
  assert.equal(await $("canvas").count(), 0);
  await page.goto("/en/products/hinged-systems/bm-83");
  await click(".product .overview");
  await $("dialog:modal").waitFor();
  await page.keyboard.press("Escape");
  await $(".product div.viewer").waitFor();
  console.log(
    "WebGL assembly, explode, component focus, zoom, reset, opening, drag, modal and 2D return passed",
  );
  const paths = Object.keys(
    JSON.parse(fs.readFileSync("dist/routes.json")).routes,
  );
  for (const width of [320, 834, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of paths) {
      if (path.endsWith("/lost")) continue;
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const result = await page.evaluate(() => [
        document.documentElement.scrollWidth,
        document.querySelectorAll("h1").length,
        Array.from(document.images)
          .filter((im) => im.complete && !im.naturalWidth)
          .map((im) => im.src),
      ]);
      if (result[0] > width || result[1] !== 1 || result[2].length)
        errors.push([width, path, result]);
    }
    console.log(width, "all content routes checked");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
