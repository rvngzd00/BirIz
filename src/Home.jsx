import React, { useState, useRef } from "react";
import { useSite, Photo, Link, number, Icon } from "./shared";
import { familyPath } from "./routes";
import { Explorer, Anatomy } from "./Explore";
import { Products } from "./Products";
const scenes = [
  ["villa", 2],
  ["facade", 1],
  ["office", 3],
];
function Hero() {
  const { t, base } = useSite(),
    [i, set] = useState(0),
    start = useRef();
  const [name, n] = scenes[i];
  const change = (d) => set((old) => (old + d + 3) % 3);
  return (
    <section
      className="hero"
      onTouchStart={(e) => (start.current = e.touches[0])}
      onTouchEnd={(e) => {
        const end = e.changedTouches[0],
          x = end.clientX - start.current.clientX;
        if (
          Math.abs(x) > 55 &&
          Math.abs(x) > Math.abs(end.clientY - start.current.clientY)
        )
          change(x < 0 ? 1 : -1);
      }}
      onKeyDown={(e) => {
        if (["ArrowLeft", "ArrowRight"].includes(e.key))
          change(e.key === "ArrowRight" ? 1 : -1);
      }}
    >
      <div className="scene" key={name}>
        <Photo
          name={name}
          priority
          wide
          alt={t.illustration + " · " + t["z" + n]}
        />
      </div>
      <div className="wrap stage">
        <div className="heroCopy">
          <h1>
            {t.hero.split("~")[0]}
            <br />
            {t.hero.split("~")[1]}
          </h1>
          <p>{t.intro}</p>
          <div className="actions">
            <Link href="#systems" icon="arrow" style="white">
              {t.explore}
            </Link>
            <Link href={base + "/contact"} style="ghost">
              {t.quote}
            </Link>
          </div>
        </div>
        <div className="heroBase">
          <div className="controls">
            <button aria-label={t.prev} onClick={() => change(-1)}>
              <Icon />
            </button>
            <button aria-label={t.next} onClick={() => change(1)}>
              <Icon />
            </button>
            <div className="counter">
              {number(i)}
              <span>
                <i style={{ transform: "translateX(" + 100 * i + "%)" }} />
              </span>
              03
            </div>
          </div>
          <a
            className="sceneLink"
            aria-live="polite"
            href={base + familyPath(n)}
          >
            <span>
              <small>{t.illustration}</small>
              {t["c" + n]}
            </span>
            <Icon name="up" />
          </a>
        </div>
      </div>
    </section>
  );
}
export function Families() {
  const { t, base } = useSite();
  return (
    <section className="wrap section" id="systems">
      <div className="heading">
        <h2>{t.systems}</h2>
        <Link href={base + "/products"} style="text" icon="arrow">
          {t.all}
        </Link>
      </div>
      <div className="families">
        {[0, 1, 2, 3].map((i) => (
          <a key={i} href={base + familyPath(i)}>
            <div className="crop">
              <Photo
                name={"family" + i}
                alt={t.illustration + " · " + t["z" + i]}
              />
            </div>
            <h3>
              {t["c" + i]}
              <Icon name="up" />
            </h3>
          </a>
        ))}
      </div>
      <div className="extra">
        {[4, 5].map((i) => (
          <a key={i} href={base + familyPath(i)}>
            {t["c" + i]} <small>0</small>
            <Icon name="up" size={16} />
          </a>
        ))}
      </div>
    </section>
  );
}
export function Gallery() {
  const { t, base } = useSite();
  return (
    <section className="wrap section">
      <div className="heading">
        <h2>{t.gallery}</h2>
        <Link style="text" href={base + "/applications"}>
          {t.applications}
        </Link>
      </div>
      <div className="gallery">
        {scenes.map(([name, i]) => (
          <a href={base + familyPath(i)} key={name}>
            <div className="crop">
              <Photo
                name={name}
                wide
                alt={t.illustration + " · " + t["z" + i]}
              />
            </div>
            <h3>
              {t["z" + i]}
              <Icon name="up" />
            </h3>
          </a>
        ))}
      </div>
      <p className="hint">{t.caption}</p>
    </section>
  );
}
export function Home() {
  const { t, items } = useSite();
  return (
    <>
      <Hero />
      <Families />
      <Explorer />
      <section className="wrap section">
        <h2>{t.featured}</h2>
        <Products
          items={["bm-83", "bg-90-panel-cephe-sistemi", "bs-66", "bzb"].map(
            (s) => items.find((p) => p.slug === s),
          )}
        />
        <p className="hint">{t.source}</p>
      </section>
      <Anatomy />
      <Gallery />
    </>
  );
}
