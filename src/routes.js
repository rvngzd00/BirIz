export const families = [
  "hinged-systems",
  "curtain-wall-systems",
  "sliding-systems",
  "office-partition-systems",
  "roof-skylights",
  "railings",
];
export const locales = ["az", "en", "ru"];
export const sections = [
  "",
  "products",
  "applications",
  "technical",
  "about",
  "contact",
  "privacy",
  "terms",
  "insights",
  "faq",
];
export const familyPath = (i) => "/products/" + families[i];
export const productPath = (p) => familyPath(p.family) + "/" + p.slug;
