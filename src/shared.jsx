import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";
import { locales, families, familyPath, productPath } from "./routes";
import { Channels } from "./Channels";
import catalog from "../generated/catalogue.json";
import { dictionary } from "./copy";
export const Site = createContext();
export const useSite = () => useContext(Site);
export function getPage(path) {
  const [, lang, section, slug, code] = path.split("/");
  const t = dictionary(lang);
  const items = catalog.map((p) => ({
    ...p,
    label:
      p.slug === "gunes-qirici-sistemleri"
        ? t.c6
        : p.name
            .split(" Cephe")[0]
            .replace(" Giydirme", "")
            .replace(" Panel", ""),
    href: "/" + lang + productPath(p),
  }));
  const family = families.indexOf(slug),
    item = items.find((p) => p.slug === code);
  const suffix = item?.name.includes("Panel Cephe")
    ? t.panel
    : item?.name.includes("Giydirme")
      ? t.curtain
      : "";
  const page = section || "home",
    title =
      (item ? [item.label, suffix].filter(Boolean).join(" · ") : "") ||
      t["c" + family] ||
      t[page] ||
      t.lost;
  const quotePath =
    "/" +
    lang +
    "/contact" +
    (item
      ? "?product=" + item.id
      : family !== -1
        ? "?family=" + families[family]
        : "");
  return {
    quotePath,
    path,
    base: "/" + lang,
    t,
    lang,
    items,
    family,
    item,
    page,
    title,
  };
}
const icons = {
  brief: "M5 4h11v4M5 4v16h14v-6M8 9h4M8 13h2M12 17l.5-3L20 6.5l2 2-7.5 7.5z",
  pause: "M8 5v14M16 5v14",
  play: "M7 4v16l12-8z",
  menu: "M2 7h20M2 16h20",
  close: "M5 5l14 14M19 5 5 19",
  plus: "M4 12h16M12 4v16",
  minus: "M4 12h16",
  globe:
    "M2 12h20M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5",
};
export function Icon({ name, size = 21 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}
export function Link({ href, children, style = "", icon }) {
  return (
    <a className={"button " + style} href={href}>
      {children}
      {icon && <Icon name={icon} size={20} />}
    </a>
  );
}
const diagrams = [
  "M3 4H29V28H3ZM15 4V28M17 7L26 10V25L17 26ZM20 16V18",
  "M3 6L20 2L29 6V27L20 30L3 27ZM20 2V30M11 4V28M3 13L20 11L29 13M3 20L20 21L29 20",
  "M2 5H30V27H2ZM13 5V27M19 5V27M16 13V19M2 30H30",
  "M2 4H30V28H2ZM11 4V28M21 4V28M14 8H21V28H14ZM17 16V19",
  "M2 17L10 6H21L30 17V22H2ZM2 17H30M10 6L18 17M21 6L14 17",
  "M2 7H30M2 10H30M4 10V26H28V10M12 10V26M20 10V26",
  "M3 6H29L25 10H3ZM3 14H29L25 18H3ZM3 22H29L25 26H3Z",
];
export function SystemMark({ index }) {
  return (
    <svg
      aria-hidden="true"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      viewBox="0 0 32 32"
    >
      <path d={diagrams[index]} />
    </svg>
  );
}
export function Photo({ name, alt = "", priority = false, wide = false }) {
  const { t } = useSite();
  const [error, bad] = useState(false);
  if (error) return <span className="missing">{t.missing}</span>;
  const url = "/media/" + name;
  return (
    <img
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      src={url + ".webp"}
      srcSet={
        wide
          ? url +
            "-small.webp 1000w, " +
            url +
            ".webp " +
            (name === "model" ? 1448 : 1942) +
            "w"
          : undefined
      }
      sizes={
        wide
          ? name === "model"
            ? "(max-width:900px) 100vw, 55vw"
            : priority
              ? "(max-width:840px) 1600px, 100vw"
              : "(max-width:840px) 100vw, 33vw"
          : undefined
      }
      width={wide ? (name === "model" ? 1448 : 1942) : 622}
      height={wide ? (name === "model" ? 1086 : 809) : 622}
      onError={() => bad(true)}
      ref={(node) => {
        if (node?.complete && !node.naturalWidth) bad(true);
      }}
    />
  );
}
function Logo() {
  const { base } = useSite();
  return (
    <a href={base} className="logo">
      <img src="/media/logo-5.png" width="450" height="180" alt="BİRİZ" />
    </a>
  );
}
function Languages({ full = false }) {
  const { path, lang } = useSite();
  const [query, set] = useState("");
  useEffect(() => {
    function sync() {
      const info = new URLSearchParams(location.search);
      for (const k of [...info.keys()])
        if (!["q", "family", "product", "compare", "zone"].includes(k))
          info.delete(k);
      set(info.size ? "?" + info : "");
    }
    sync();
    window.addEventListener("cataloguechange", sync);
    return () => window.removeEventListener("cataloguechange", sync);
  }, []);
  return locales.map((l) => (
    <a
      key={l}
      lang={l}
      aria-current={lang === l ? "page" : undefined}
      href={"/" + l + path.slice(3).replace("/lost", "") + query}
    >
      {full
        ? { az: "Azərbaycanca", en: "English", ru: "Русский" }[l]
        : l.toUpperCase()}
    </a>
  ));
}
export function Header() {
  const { t, base, page, lang, items, quotePath } = useSite();
  const [open, set] = useState(""),
    [solid, scroll] = useState(false);
  useEffect(() => {
    const update = () => scroll(window.scrollY > 18);
    function close(e) {
      if (!e.target.closest("header")) set("");
    }
    update();
    window.addEventListener("scroll", update);
    document.addEventListener("pointerdown", close);
    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", close);
    };
  }, []);
  const focusLanguage = useRef(false);
  useEffect(() => {
    if (open === "languages" && focusLanguage.current)
      document.querySelector(".langs a")?.focus();
    focusLanguage.current = false;
  }, [open]);
  const toggle = (key) => () => set(open === key ? "" : key);
  const active = (k) => (page === k ? "page" : undefined);
  return (
    <>
      <a href="#main" className="skip">
        {t.skip}
      </a>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            document.querySelector('[data-trigger="' + open + '"]')?.focus();
            set("");
          }
        }}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
            set("");
        }}
        className={page === "home" && !solid && !open ? "clear" : ""}
      >
        <div className="wrap bar">
          <Logo />
          <button
            className="hamburger"
            aria-expanded={open === "menu"}
            aria-label={t.menu}
            data-trigger="menu"
            onClick={toggle("menu")}
          >
            <Icon name={open === "menu" ? "close" : "menu"} />
          </button>
          <nav className={open === "menu" ? "opened" : ""}>
            <a aria-current={active("home")} href={base}>
              {t.home}
            </a>
            <div className="navproducts">
              <a aria-current={active("products")} href={base + "/products"}>
                {t.products}
              </a>
              <button
                aria-label={t.category}
                data-trigger="families"
                aria-expanded={open === "families"}
                onClick={toggle("families")}
              >
                <Icon name={open === "families" ? "minus" : "plus"} size={14} />
              </button>
              {(open === "families" || open === "menu") && (
                <div className="mega">
                  {families.map((f, i) => (
                    <a key={f} href={base + familyPath(i)}>
                      {t["c" + i]}{" "}
                      <small>
                        {items.filter((p) => p.family === i).length}
                      </small>
                    </a>
                  ))}
                </div>
              )}
            </div>
            {["applications", "about", "contact"].map((k) => (
              <a key={k} href={base + "/" + k} aria-current={active(k)}>
                {t[k]}
              </a>
            ))}
            <a className="mobile" href={base + "/technical"}>
              {t.technical}
            </a>
          </nav>
          <div className="tools">
            <a
              className="searchIcon"
              href={base + "/products#search"}
              aria-label={t.search}
            >
              <Icon name="search" size={23} />
            </a>
            <div className="language">
              <button
                data-trigger="languages"
                aria-controls={open === "languages" ? "languages" : undefined}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    if (open === "languages")
                      document.querySelector(".langs a")?.focus();
                    else {
                      focusLanguage.current = true;
                      set("languages");
                    }
                  }
                }}
                aria-label={t.lang + " " + lang.toUpperCase()}
                aria-expanded={open === "languages"}
                onClick={toggle("languages")}
              >
                <Icon name="globe" size={18} />
                {lang.toUpperCase()}
              </button>
              {open === "languages" && (
                <div
                  className="langs"
                  id="languages"
                  onKeyDown={(e) => {
                    if (["ArrowUp", "ArrowDown"].includes(e.key)) {
                      e.preventDefault();
                      const links = Array.from(e.currentTarget.children);
                      links[
                        (links.indexOf(e.target) +
                          (e.key === "ArrowUp" ? 2 : 1)) %
                          3
                      ].focus();
                    }
                  }}
                >
                  <Languages full />
                </div>
              )}
            </div>
            <Link style="outline" href={quotePath}>
              {t.quote}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
export function Footer() {
  const { base, t, page, quotePath } = useSite();
  return (
    <footer>
      {page !== "contact" && (
        <div className="wrap band">
          <h2>{t.project}</h2>
          <Link style="gold" icon="brief" href={quotePath}>
            {t.brief}
          </Link>
        </div>
      )}
      <div className="wrap foot">
        <Channels />
        {[
          ["products", "applications", "technical"],
          ["about", "contact", "faq", "insights"],
          ["privacy", "terms"],
        ].map((group) => (
          <div key={group[0]}>
            {group.map((k) => (
              <a key={k} href={base + "/" + k}>
                {t[k]}
              </a>
            ))}
          </div>
        ))}
        <div className="inline">
          <Languages />
        </div>
      </div>
      <div className="wrap end">
        <small>© 2026 BİRİZ</small>
        <small>{t.draft}</small>
        <a href="#top">{t.back}</a>
      </div>
    </footer>
  );
}
