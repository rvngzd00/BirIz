import React, { useEffect, useState } from "react";
import {
  Site,
  getPage,
  useSite,
  Header,
  Footer,
  Icon,
  Link,
  Photo,
} from "./shared";
import { families, familyPath } from "./routes";
import { Home, Gallery, Families } from "./Home";
import contacts from "../generated/contacts.json";
import { Product, Catalogue } from "./Products";
import { Anatomy, Explorer } from "./Explore";

function Enquiry() {
  const { t, items, lang } = useSite();
  const [group, change] = useState(-1),
    [product, set] = useState("");
  useEffect(() => {
    const p = items.find(
      (i) => i.id === new URLSearchParams(location.search).get("product"),
    );
    change(
      families.indexOf(new URLSearchParams(location.search).get("family")),
    );
    if (p) {
      change(p.family);
      set(p.id);
    }
  }, []);
  const selected = items.find((i) => i.id === product);
  const context = [
    t.inquiry,
    group >= 0 ? t["c" + group] : "",
    selected?.label,
    product,
    lang.toUpperCase(),
  ]
    .filter(Boolean)
    .join(" · ");
  function save(e) {
    e.preventDefault();
    const fields = new FormData(e.target);
    const lines = [
      t.quote + " · BİRİZ · " + lang,
      t.category + " — " + t["c" + group],
      product &&
        t.product +
          " — " +
          items.find((p) => p.id === product).label +
          " (" +
          product +
          ")",
      ...Array.from(fields, ([k, v]) => v.trim() && t[k] + " — " + v.trim()),
    ];
    const url = URL.createObjectURL(
      new Blob([lines.filter(Boolean).join("\n")], {
        type: "text/plain;charset=utf-8",
      }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "BIRIZ-" + lang + ".txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  return (
    <div className="wrap split contact">
      <div>
        <h2>{t.brief}</h2>
        <p>{t.notice}</p>
        <div className="channels">
          {contacts.phone && (
            <a href={"tel:" + contacts.phone}>{contacts.phone}</a>
          )}
          {contacts.email && (
            <a
              href={
                "mailto:" +
                contacts.email +
                "?subject=" +
                encodeURIComponent(context)
              }
            >
              {contacts.email}
            </a>
          )}
          {contacts.whatsapp && (
            <a
              href={
                "https://wa.me/" +
                contacts.whatsapp.slice(1) +
                "?text=" +
                encodeURIComponent(context)
              }
            >
              WhatsApp ↗
            </a>
          )}
        </div>
      </div>
      <form
        onSubmit={save}
        method="dialog"
        onInvalid={(e) => e.target.setCustomValidity(t.required)}
        onInput={(e) => e.target.setCustomValidity("")}
      >
        <label>
          {t.category}
          <select
            required
            value={group === -1 ? "" : group}
            onChange={(e) => {
              change(+e.target.value);
              set("");
            }}
          >
            <option value="" disabled>
              —
            </option>
            {families.map((k, i) => (
              <option value={i} key={k}>
                {t["c" + i]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t.product}
          <select value={product} onChange={(e) => set(e.target.value)}>
            <option value="">{t.optional}</option>
            {items
              .filter((p) => group === p.family)
              .map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
          </select>
        </label>
        {["name", "method", "type"].map((k) => (
          <label key={k}>
            {t[k]}
            <input name={k} required maxLength={150} pattern=".*\S.*" />
          </label>
        ))}
        <label>
          {t.message}
          <textarea name="message" rows="4" maxLength={3000} required />
        </label>
        <button className="button">
          {t.save}
          <Icon name="download" />
        </button>
      </form>
    </div>
  );
}
function Inner() {
  const { page, base, t, title, item, family } = useSite();
  return (
    <>
      <div className="wrap title">
        <div className="crumb">
          <a href={base}>{t.home}</a> /{" "}
          {family !== -1 && (
            <>
              <a href={base + "/products"}>{t.products}</a> /{" "}
            </>
          )}
          {item && (
            <>
              <a href={base + familyPath(family)}>{t["c" + family]}</a> /{" "}
            </>
          )}
          {title}
        </div>
        <h1>{title}</h1>
      </div>
      {page === "products" ? (
        item ? (
          <Product />
        ) : (
          <Catalogue />
        )
      ) : page === "applications" ? (
        <>
          <Explorer />
          <Gallery />
        </>
      ) : page === "technical" ? (
        <>
          <p className="wrap">{t.noDocs}</p>
          <Anatomy />
        </>
      ) : page === "contact" ? (
        <Enquiry />
      ) : page === "about" ? (
        <>
          <div className="wrap about">
            <h2>{t.story}</h2>
            <div className="crop">
              <Photo
                name="facade"
                priority
                wide
                alt={t.illustration + " · " + t.z1}
              />
            </div>
            <small>{t.caption}</small>
          </div>
          <Families />
        </>
      ) : (
        <div className="wrap empty">
          {page !== "lost" && <p>{t.pending}</p>}
          <Link href={base + "/products"}>{t.all}</Link>
        </div>
      )}
    </>
  );
}
export function App({ path }) {
  const site = getPage(path);
  return (
    <Site.Provider value={site}>
      <div id="top">
        <Header />
        <main id="main">{site.page === "home" ? <Home /> : <Inner />}</main>
        <Footer />
      </div>
    </Site.Provider>
  );
}
