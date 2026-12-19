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
    // Catalogue observations with alternatives must never become approved dimensions.
    const observations = {};
    if (
      ![
        "es-45-ey-45",
        "bg50-steel",
        "bk-77",
        "bg-50-giydirme-cephe-sistemi",
      ].includes(slug)
    ) {
      for (const k of [
        "frame_depth_mm",
        "profile_wall_thickness_mm",
        "thermal_break_mm",
        "max_glass_thickness_mm",
        "mullion_transom_depth_mm",
        "mullion_profile_range_mm",
        "profile_width_mm",
        "blade_sizes_mm",
      ]) {
        if (/^\d+(?:\.\d+)?(?:(?: or | \/ |–)\d+(?:\.\d+)?)*$/.test(s[k]))
          observations[k] = s[k].replaceAll(" or ", " / ") + " mm";
      }
      if (s.opening_options?.startsWith("inward / outward"))
        observations.opening = "inOut";
      if (s.type?.startsWith("insulated lift-slide"))
        observations.opening = "liftSlide";
      if (s.type?.startsWith("folding / accordion"))
        observations.opening = "folding";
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
    return { id, name, slug, family, facts, observations, approved };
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
