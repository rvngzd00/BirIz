import fs from "node:fs";
import { families } from "../src/routes.js";
const { products } = JSON.parse(
  fs.readFileSync("research/product-catalog.json"),
);
const signoffs = JSON.parse(fs.readFileSync("engineering/spec-approvals.json"));
const allowed = [
  "frame_depth_mm",
  "sash_depth_mm",
  "visible_profile_width_mm",
  "frame_width_mm",
  "thermal_break_mm",
  "alloy",
  "seals",
  "profile_wall_thickness_mm",
];
const catalogue = products.map(
  ({ id, name, category, slug, specifications: s }) => {
    const family = families.indexOf(
      category.toLowerCase().replaceAll(" ", "-"),
    );
    if (family < 0) throw Error(category);
    // Keep observed, single-valued fields separate from reviewed engineering data.
    const facts = {};
    if (
      ![
        "es-45-ey-45",
        "bg50-steel",
        "bk-77",
        "bg-50-giydirme-cephe-sistemi",
      ].includes(slug)
    ) {
      for (const k of allowed) {
        const value = s[k];
        if (
          value &&
          (/^\d+(\.\d+)?$/.test(value) ||
            ["EPDM", "AA6063 / AlMgSi 0.5 F22"].includes(value))
        )
          facts[k] = value + (k.endsWith("_mm") ? " mm" : "");
      }
      if (slug === "bs-66" && s.frame_depth_mm === "66 (double track)")
        facts.double = "66 mm";
      if (slug === "bpk" && s.adjustment === "telescopic adjustable trim")
        facts.trim = true;
      if (
        slug === "gunes-qirici-sistemleri" &&
        s.adjustment === "fixed / adjustable angle (source-listed)"
      )
        facts.blades = true;
    }
    const approved = Object.keys(facts).filter((key) => {
      const review = signoffs[id]?.[key];
      return (
        typeof facts[key] === "string" &&
        review?.status === "approved" &&
        review.value === facts[key] &&
        review.reviewedBy &&
        review.reviewedAt &&
        review.sourceDocument &&
        review.variant === "all"
      );
    });
    return { id, name, slug, family, facts, approved };
  },
);
if (new Set(catalogue.map((p) => p.id)).size !== 23)
  throw Error("Catalogue count");
fs.mkdirSync("generated", { recursive: true });
fs.writeFileSync(
  "generated/catalogue.json",
  JSON.stringify(catalogue, null, 2),
);

const contacts = {};
for (const [key, format] of Object.entries({
  email: /^[^\s@?#]+@[^\s@?#]+\.[^\s@?#]+$/,
  phone: /^\+[1-9]\d{6,14}$/,
  whatsapp: /^\+[1-9]\d{6,14}$/,
})) {
  const value = process.env["PUBLIC_CONFIRMED_" + key.toUpperCase()];
  if (value && !format.test(value)) throw Error("Invalid public " + key);
  if (value) contacts[key] = value;
}
fs.writeFileSync("generated/contacts.json", JSON.stringify(contacts));
