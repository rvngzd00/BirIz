import { test } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

// String-only fixtures for the opt-in portions of the UI. No external requests.
test("optional public content renders only in a configured build", async () => {
  const data = {
    partners: [{ name: "TEST_LOGO", logo: "/media/test.png" }],
    reviews: [{ author: "TEST_AUTHOR", text: "TEST_QUOTE", lang: "en" }],
    social: { Instagram: "https://example.invalid/test" },
    location: {
      address: "TEST_ADDRESS",
      pin: "TEST_PIN",
      embed: "https://example.invalid/test-map",
    },
  };
  const server = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    plugins: [
      {
        name: "channel-test-fixtures",
        enforce: "pre",
        resolveId(id) {
          if (id.endsWith("engineering/public-content.json"))
            return "\0fixture-content";
          if (id.endsWith("generated/contacts.json"))
            return "\0fixture-contacts";
        },
        load(id) {
          if (id === "\0fixture-content")
            return Object.entries(data)
              .map(
                ([key, v]) =>
                  "export const " + key + "=" + JSON.stringify(v) + ";",
              )
              .join("\n");
          if (id === "\0fixture-contacts")
            return 'export default {whatsapp:"+10000000000"}';
        },
      },
    ],
  });
  try {
    const { App } = await server.ssrLoadModule("/src/App.jsx");
    const render = (path) =>
      renderToStaticMarkup(React.createElement(App, { path }));
    const home = render("/en"),
      contact = render("/en/contact");
    assert.match(home, /TEST_LOGO/);
    assert.match(home, /TEST_QUOTE/);
    assert.doesNotMatch(render("/az"), /TEST_QUOTE/);
    assert.match(contact, /aria-label="Instagram"><svg/);
    assert.match(contact, /https:\/\/wa.me\/10000000000/);
    assert.match(contact, /destination=TEST_PIN/);
    assert.match(contact, /<iframe title="TEST_ADDRESS"/);
  } finally {
    await server.close();
  }
});
