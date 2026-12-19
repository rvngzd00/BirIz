import React, { useState, useRef, useEffect } from "react";
import { useSite, Photo, Link, Icon, SystemMark } from "./shared";
import { familyPath } from "./routes";
import { Explorer, Anatomy } from "./Explore";
import { Products } from "./Products";
import { Company, Trust } from "./Company";
const scenes = [
  ["villa", 2],
  ["facade", 1],
  ["office", 3],
  ["bm-83", 0],
];
const duration = 8200;
function Hero() {
  const { t, base } = useSite();
  const [index, set] = useState(0),
    [paused, pause] = useState(false),
    [visible, show] = useState(false),
    [loaded, load] = useState(1);
  const start = useRef(),
    hero = useRef();
  const [name, n] = scenes[index];
  const running = visible && !paused;
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => pause(motion.matches);
    preference();
    motion.addEventListener("change", preference);
    let intersects = false;
    const update = () => show(!document.hidden && intersects);
    const observer = new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting;
      update();
    });
    observer.observe(hero.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  useEffect(() => {
    if (!running) return;
    const next = (index + 1) % scenes.length;
    const preload = setTimeout(() => load((mask) => mask | (1 << next)), 1500);
    const timer = setTimeout(() => set(next), duration);
    return () => {
      clearTimeout(timer);
      clearTimeout(preload);
    };
  }, [index, running]);
  function choose(i) {
    pause(true);
    set((i + scenes.length) % scenes.length);
    load((mask) => mask | (1 << ((i + scenes.length) % scenes.length)));
  }
  return (
    <section
      className="hero"
      ref={hero}
      aria-label={t.systems}
      data-playing={running}
      style={{ "--duration": duration + "ms" }}
      onTouchStart={(e) => {
        start.current = e.touches[0];
      }}
      onTouchEnd={(e) => {
        const end = e.changedTouches[0];
        if (!start.current) return;
        const x = end.clientX - start.current.clientX;
        if (
          Math.abs(x) > 55 &&
          Math.abs(x) > Math.abs(end.clientY - start.current.clientY)
        )
          choose(index + (x < 0 ? 1 : -1));
      }}
      onKeyDown={(e) => {
        if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          choose(index + (e.key === "ArrowRight" ? 1 : -1));
        }
      }}
      onFocus={(e) => {
        if (e.target.matches(":focus-visible") && !e.target.closest(".player"))
          pause(true);
      }}
    >
      {scenes.map(([asset, f], j) => (
        <div key={asset} className={"scene " + asset} aria-hidden={j !== index}>
          {(loaded & (1 << j)) !== 0 && (
            <Photo
              name={asset}
              priority={j === 0}
              wide={f !== 0}
              alt={f === 0 ? "BM-83" : t.illustration + " · " + t["z" + f]}
            />
          )}
        </div>
      ))}
      <div className="wrap stage">
        <div className="heroCopy">
          <div key={name} className="slideText">
            <span className="kicker">{t["topic" + n]}</span>
            <h1>
              {(index ? t["headline" + n] : t.hero).split("~").map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p>{index ? t["lead" + n] : t.intro}</p>
          </div>
          <div
            className="actions"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") pause(true);
            }}
          >
            <Link href={base + "/contact"} style="gold" icon="brief">
              {t.quote}
            </Link>
            <Link
              href={index ? base + familyPath(n) : "#systems"}
              style="text sceneLink"
            >
              {index ? t["c" + n] : t.explore}
            </Link>
          </div>
        </div>
        <div className="heroBase">
          <div className="controls">
            {scenes.map(([asset, f], j) => (
              <button
                key={asset}
                aria-pressed={index === j}
                aria-label={t["tab" + f]}
                onClick={() => choose(j)}
              >
                <SystemMark index={f} />
                <span>{t["tab" + f]}</span>
                {index === j && <i key={String(running)} />}
              </button>
            ))}
          </div>
          <button
            className="player"
            aria-label={paused ? t.play : t.pause}
            onClick={() => pause(!paused)}
          >
            <Icon name={paused ? "play" : "pause"} size={18} />
          </button>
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
        <Link href={base + "/products"} style="text">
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
              <div className="sample">
                <Photo
                  name={
                    [
                      "bm-83-thumb",
                      "bg-90-panel-cephe-sistemi-thumb",
                      "bs-66-thumb",
                      "bzb-thumb",
                    ][i]
                  }
                  alt=""
                />
                <span>{["BM-83", "BG-90", "BS-66", "BZB"][i]}</span>
              </div>
            </div>
            <h3>{t["c" + i]}</h3>
            <span className="familyNote">{t["z" + i]}</span>
          </a>
        ))}
      </div>
      <div className="extra">
        {[4, 5].map((i) => (
          <a key={i} href={base + familyPath(i)}>
            <SystemMark index={i} />
            {t["c" + i]}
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
        {scenes.slice(0, 3).map(([name, i]) => (
          <a href={base + familyPath(i)} key={name}>
            <div className="crop">
              <Photo
                name={name}
                wide
                alt={t.illustration + " · " + t["z" + i]}
              />
            </div>
            <h3>{t["z" + i]}</h3>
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
      <Company />
      <Trust />
    </>
  );
}
