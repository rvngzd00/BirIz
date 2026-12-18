import React, { useState } from "react";
import { useSite, Photo, Link, Icon, number } from "./shared";
import { familyPath } from "./routes";

const pins = [
  [56, 54],
  [21, 47],
  [71, 79],
  [86, 69],
  [46, 22],
  [62, 63],
  [77, 39],
];
export function Explorer() {
  const { t, base, items } = useSite();
  const [focus, select] = useState(1);
  return (
    <section className="pale">
      <div className="wrap section split">
        <div>
          <h2>{t.building}</h2>
          <p>{t.question}</p>
          <div className="choices">
            {pins.map((_, i) => (
              <button
                key={i}
                aria-pressed={i === focus}
                onClick={() => select(i)}
              >
                <small>{number(i)}</small>
                {t["z" + i]}
                <Icon name="arrow" size={18} />
              </button>
            ))}
          </div>
        </div>
        <div className="building">
          <div className="model">
            <Photo
              name="model"
              wide
              alt={t.illustration + " · " + t.building}
            />
            {pins.map(([x, y], i) => (
              <button
                key={i}
                aria-label={number(i) + " " + t["z" + i]}
                aria-pressed={i === focus}
                onClick={() => select(i)}
                className="pin"
                style={{ left: x + "%", top: y + "%" }}
              >
                {number(i)}
              </button>
            ))}
          </div>
          <div className="selection" aria-live="polite">
            <div>
              <h3>{t["c" + focus]}</h3>
              {[4, 5].includes(focus) && <small>{t.empty}</small>}
            </div>
            <Link
              href={
                focus === 6
                  ? items.find((p) => p.slug === "gunes-qirici-sistemleri").href
                  : base + familyPath(focus)
              }
              style="text"
            >
              {focus === 6 ? t.product : t.category}
            </Link>
          </div>
          <small>{t.caption}</small>
        </div>
      </div>
    </section>
  );
}
export function Diagram() {
  return (
    <svg
      className="diagram"
      aria-hidden="true"
      viewBox="0 0 480 360"
      fill="none"
      stroke="#293b48"
      strokeWidth="2.4"
    >
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" stroke="#ccd5d9" strokeWidth=".8" />
        </pattern>
      </defs>
      <path fill="url(#grid)" stroke="none" d="M0 0h480v360H0z" />
      <g fill="#cfe2e9">
        <path d="M200 25v130h12V25m38 0v130h12V25" />
        <path fill="#8a999d" d="M212 140h38v15h-38z" />
      </g>
      <g fill="#a5b4bd" fillRule="evenodd">
        <path d="M104 237h80v67h-80zM111 244v53h66v-53zM257 237h90v67h-90zM264 244v53h76v-53z" />
        <path d="M145 111h40v52h20v62h-60zM152 118v100h46v-48h-20v-52zM262 164h54v61h-54zM269 171v47h40v-47zM278 112h38v52h-38zM285 119v38h24v-38z" />
        <path d="M104 237v-48h10v41h22v7zM347 304h23v-90h-13v72h-10z" />
      </g>
      <g fill="#33424b">
        <path d="M185 117h15v14h-15zM262 117h16v14h-16zM116 214l29-15v18zM304 225v12h-24v-12zM161 225v12h-12v-12zM216 155h28v13h-28z" />
      </g>
      <path
        strokeWidth="7"
        stroke="#8e633e"
        d="M184 250h73m-73 40h73m-52-114h57m-57 37h57"
      />
      <path d="M72 304h324" strokeDasharray="4 6" />
    </svg>
  );
}
const parts = [
  [28, 75],
  [62, 54],
  [43, 19],
  [38, 34],
  [46, 70],
];
export function Viewer({ image, labels, points = parts, diagram = false }) {
  const { t } = useSite(),
    [i, choose] = useState(0),
    [zoom, set] = useState(1);
  const [x, y] = points[i];
  return (
    <div className="viewer">
      <div className="viewport">
        <div
          className="zoomImage"
          style={{
            transform: "scale(" + zoom + ")",
            transformOrigin: x + "% " + y + "%",
          }}
        >
          {diagram ? (
            <Diagram />
          ) : (
            <Photo name={image} alt={t.context} priority />
          )}
        </div>
        {points.map(([a, b], n) => (
          <button
            key={n}
            className="pin"
            style={{ left: a + "%", top: b + "%" }}
            hidden={zoom > 1 && i !== n}
            onClick={() => choose(n)}
            aria-label={number(n) + " " + labels[n]}
            aria-pressed={i === n}
          >
            {number(n)}
          </button>
        ))}
        <div className="zoom">
          <button
            aria-label={t.out}
            disabled={zoom === 1}
            onClick={() => set(zoom - 0.5)}
          >
            <Icon name="minus" />
          </button>
          <button
            aria-label={zoom * 100 + "% · " + t.reset}
            onClick={() => set(1)}
          >
            {zoom * 100}%
          </button>
          <button
            aria-label={t.zoom}
            disabled={zoom >= 3}
            onClick={() => set(zoom + 0.5)}
          >
            <Icon name="plus" />
          </button>
        </div>
      </div>
      <small>{diagram ? t.schematic : t.context}</small>
      <div className="parts">
        {labels.map((l, n) => (
          <button key={n} aria-pressed={i === n} onClick={() => choose(n)}>
            {number(n)} · {l}
          </button>
        ))}
      </div>
      <div aria-live="polite">{diagram && <p>{t["desc" + i]}</p>}</div>
    </div>
  );
}
export function Anatomy() {
  const { t, base } = useSite();
  return (
    <section className="pale">
      <div className="wrap section split">
        <div>
          <h2>{t.anatomy}</h2>
          <p>{t.schematic}</p>
          <Link style="text" href={base + familyPath(0)}>
            {t.c0}
          </Link>
        </div>
        <Viewer diagram labels={parts.map((_, i) => t["part" + i])} />
      </div>
    </section>
  );
}
