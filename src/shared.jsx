import React, { createContext, useContext, useState, useEffect } from "react";
import { locales, families, familyPath, productPath } from "./routes";
import catalog from "../generated/catalogue.json";
import { dictionary } from "./copy";
export const Site = createContext();
export const useSite = () => useContext(Site);
export const number = (n) => String(n + 1).padStart(2, "0");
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
  arrow: "M3 12h18m-7-7 7 7-7 7",
  up: "M5 19 19 5M6 5h13v13",
  down: "m6 9 6 6 6-6",
  menu: "M2 7h20M2 16h20",
  close: "M5 5l14 14M19 5 5 19",
  plus: "M4 12h16M12 4v16",
  minus: "M4 12h16",
  globe:
    "M2 12h20M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5",
  download: "M12 2v14m-6-6 6 6 6-6M3 16v5h18v-5",
};
export function Icon({ name = "arrow", size = 21 }) {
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
export function Link({ href, children, style = "", icon = "up" }) {
  return (
    <a className={"button " + style} href={href}>
      {children}
      <Icon name={icon} size={19} />
    </a>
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
function Languages() {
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
      {l.toUpperCase()}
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
    document.addEventListener("click", close);
    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("click", close);
    };
  }, []);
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
          if (!e.currentTarget.contains(e.relatedTarget)) set("");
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
                <Icon name="down" size={15} />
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
                aria-label={t.lang + " " + lang.toUpperCase()}
                aria-expanded={open === "languages"}
                onClick={toggle("languages")}
              >
                <Icon name="globe" size={18} />
                {lang.toUpperCase()}
                <Icon name="down" size={14} />
              </button>
              {open === "languages" && (
                <div className="langs">
                  <Languages />
                </div>
              )}
            </div>
            <Link style="white" href={quotePath}>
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
          <Link style="white" href={quotePath}>
            {t.brief}
          </Link>
        </div>
      )}
      <div className="wrap foot">
        <Logo />
        {[
          ["products", "applications", "technical"],
          ["about", "contact"],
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
        <small>© BİRİZ</small>
        <small>{t.draft}</small>
        <a href="#top">{t.back} ↑</a>
      </div>
    </footer>
  );
}
