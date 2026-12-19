import React, { useState } from "react";
import { useSite, Photo, Link } from "./shared";
import { partners, reviews } from "../engineering/public-content.json";

export function Company() {
  const { t, base, page } = useSite();
  return (
    <section className="wrap section company">
      <div className="collage">
        <div className="crop">
          <Photo name="family1" alt={t.illustration + " · " + t.z1} />
        </div>
        <div className="crop">
          <Photo name="family0" alt={t.illustration + " · " + t.z0} />
        </div>
      </div>
      <div>
        <span className="kicker">BİRİZ</span>
        <h2>{t.experience}</h2>
        <p>{t.expertise}</p>
        <p>{t.story}</p>
        {page === "home" ? (
          <Link style="text" href={base + "/about"}>
            {t.about}
          </Link>
        ) : (
          <Link style="text" href={base + "/applications"}>
            {t.applications}
          </Link>
        )}
      </div>
    </section>
  );
}

export function Trust() {
  const { t, lang } = useSite();
  const [paused, pause] = useState(false),
    [active, select] = useState(0);
  const quotes = reviews.filter((r) => r.lang === lang);
  return (
    <>
      {partners.length > 0 && (
        <section className="wrap section partners">
          <div className="heading">
            <h2>{t.partners}</h2>
            <button onClick={() => pause(!paused)}>
              {paused ? t.play : t.pause}
            </button>
          </div>
          <div className="track" data-paused={paused}>
            {[0, 1].map((k) => (
              <div key={k} aria-hidden={!!k}>
                {partners.map((p) => (
                  <img loading="lazy" src={p.logo} key={p.name} alt={p.name} />
                ))}
              </div>
            ))}
          </div>
        </section>
      )}
      {quotes.length > 0 && (
        <section className="pale">
          <div className="wrap section">
            <h2>{t.reviews}</h2>
            <figure key={active} aria-live="polite">
              <blockquote>{quotes[active].text}</blockquote>
              <figcaption>{quotes[active].author}</figcaption>
            </figure>
            {quotes.length > 1 && (
              <div className="parts">
                {quotes.map((q, i) => (
                  <button
                    key={i}
                    aria-pressed={i === active}
                    onClick={() => select(i)}
                  >
                    {q.author}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
