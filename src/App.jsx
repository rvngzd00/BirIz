import React from "react";
import { Site, getPage, useSite, Header, Footer, Link } from "./shared";
import { familyPath } from "./routes";
import { Channels } from "./Channels";
import { Company, Trust } from "./Company";
import { Home, Gallery, Families } from "./Home";
import { Enquiry } from "./Enquiry";
import { Product, Catalogue } from "./Products";
import { Anatomy, Explorer } from "./Explore";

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
          <Company />
          <Trust />
          <Families />
        </>
      ) : page === "faq" ? (
        <div className="wrap split help">
          <aside>
            <Channels />
          </aside>
          <section>
            {[
              ["qCompare", "aCompare", "products"],
              ["qDrawing", "modelNote", "technical"],
              ["qData", "aData", "contact"],
              ["qSend", "notice", "contact"],
            ].map(([q, a, d]) => (
              <details key={q}>
                <summary>{t[q]}</summary>
                <p>{t[a]}</p>
                <Link style="text" href={base + "/" + d}>
                  {t[d]}
                </Link>
              </details>
            ))}
          </section>
        </div>
      ) : page === "insights" ? (
        <>
          <p className="wrap">{t.pending}</p>
          <Gallery />
        </>
      ) : (
        <div className="wrap empty">
          {page !== "lost" && <p>{t.pending}</p>}
          <div className="actions">
            <Link href={base + "/products"}>{t.all}</Link>
            <Link style="text" href={base + "/contact"}>
              {t.contact}
            </Link>
          </div>
          {["privacy", "terms"].includes(page) && (
            <aside>
              <h2>{t.brief}</h2>
              <p>{t.notice}</p>
              <Channels />
            </aside>
          )}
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
