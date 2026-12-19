import React, { useState, useRef, useEffect } from "react";
import { useSite, Photo, Link, Icon, SystemMark } from "./shared";
import { familyPath } from "./routes";
import { Lab } from "./Lab";
const pins = [
  [56, 55],
  [23, 49],
  [69, 78],
  [85, 70],
  [46, 22],
  [66, 62],
  [78, 38],
];
const zones = [
  "459,410 614,370 614,441 459,491",
  "30,146 432,352 432,675 30,431",
  "600,535 769,487 769,637 600,686",
  "772,486 965,430 965,579 772,634",
  "228,105 377,70 700,196 700,214 529,259 228,126",
  "455,451 507,480 978,353 978,400 507,529 455,501",
  "458,351 889,234 889,293 458,412",
];
export function Explorer() {
  const { t, base, items } = useSite();
  const [focus, select] = useState(null);
  const [x, y] = pins[focus ?? 1];
  const scale = focus === null ? 1 : focus === 1 ? 1.32 : 1.55;
  const move = (pos) =>
    Math.max(100 * (1 - scale), Math.min(0, 50 - pos * scale));
  const toggle = (i) => select(i === focus ? null : i);
  const related = items.filter(
    (p) => (p.slug === "gunes-qirici-sistemleri" ? 6 : p.family) === focus,
  );
  return (
    <section className="pale">
      <div className="wrap section split explorer">
        <div>
          <h2>{t.building}</h2>
          <p>{t.question}</p>
          <div className="choices">
            {pins.map((_, i) => (
              <button
                key={i}
                aria-pressed={i === focus}
                onClick={() => toggle(i)}
              >
                <SystemMark index={i} />
                {t["z" + i]}
              </button>
            ))}
          </div>
        </div>
        <div className="building">
          <div className="model">
            <div
              className="buildingView"
              style={{
                transform:
                  "translate(" +
                  move(x) +
                  "%," +
                  move(y) +
                  "%) scale(" +
                  scale +
                  ")",
              }}
            >
              <Photo
                name="model"
                wide
                alt={t.illustration + " · " + t.building}
              />
              <svg className="zones" aria-hidden="true" viewBox="0 0 1000 750">
                {zones.map((points, i) => (
                  <polygon
                    key={i}
                    points={points}
                    opacity={i === focus ? 1 : 0}
                  />
                ))}
              </svg>
            </div>
            {pins.map(([a, b], i) => (
              <button
                key={i}
                className="pin"
                aria-label={t["z" + i]}
                aria-pressed={focus === i}
                onClick={() => toggle(i)}
                style={{
                  left: move(x) + a * scale + "%",
                  top: move(y) + b * scale + "%",
                }}
                tabIndex={focus !== null && focus !== i ? -1 : 0}
                hidden={focus !== null && focus !== i}
              >
                <Icon name={focus === i ? "minus" : "plus"} size={16} />
              </button>
            ))}
            {focus !== null && (
              <button className="overview" onClick={() => select(null)}>
                {t.reset}
              </button>
            )}
          </div>
          <div aria-live="polite" className="selection">
            {focus !== null ? (
              <div key={focus}>
                <span className="kicker">{t["z" + focus]}</span>
                <h3>{t["c" + focus]}</h3>
                {related.length === 0 && <small>{t.empty}</small>}
                <div className="related">
                  {related.map((p) => (
                    <a href={p.href} key={p.id}>
                      {p.label}
                    </a>
                  ))}
                </div>
                {focus !== 6 && (
                  <Link style="text" href={base + familyPath(focus)}>
                    {t.category}
                  </Link>
                )}
              </div>
            ) : (
              <small>{t.caption}</small>
            )}
          </div>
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
export function Viewer({ image, labels, points, diagram = false }) {
  const { t, item } = useSite(),
    [i, choose] = useState(0),
    [zoom, set] = useState(1),
    [full, expand] = useState(false);
  const [x, y] = points[i];
  const drag = useRef(),
    stage = useRef(),
    [pan, move] = useState([0, 0]);
  function focus(n, z) {
    choose(n);
    set(z);
    move([0, 0]);
  }
  useEffect(() => {
    if (!full) return;
    const dialog = stage.current;
    const exit = () => expand(false);
    dialog.addEventListener("cancel", exit);
    dialog.showModal();
    return () => {
      dialog.removeEventListener("cancel", exit);
      dialog.close();
    };
  }, [full]);
  const Box = full ? "dialog" : "div";
  return (
    <Box
      ref={stage}
      className="viewer"
      aria-label={full ? t.expand : undefined}
    >
      <div className="viewport">
        <div
          className="zoomImage"
          style={{
            transform:
              "translate(" + pan[0] + "%," + pan[1] + "%) scale(" + zoom + ")",
            transformOrigin: x + "% " + y + "%",
            touchAction: zoom > 1 ? "none" : "auto",
            cursor: zoom > 1 ? "grab" : "auto",
          }}
          onPointerDown={(e) => {
            if (zoom === 1) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = [e.clientX, e.clientY, ...pan];
          }}
          onPointerMove={(e) => {
            if (!drag.current) return;
            const [a, b, u, v] = drag.current;
            const limit = (d, p) =>
              Math.min((zoom - 1) * p, Math.max(d, (zoom - 1) * (p - 100)));
            move([
              limit(
                u + ((e.clientX - a) * 100) / e.currentTarget.offsetWidth,
                x,
              ),
              limit(
                v + ((e.clientY - b) * 100) / e.currentTarget.offsetHeight,
                y,
              ),
            ]);
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
          onDragStart={(e) => e.preventDefault()}
        >
          {diagram ? (
            <Diagram />
          ) : (
            <Photo name={image} alt={item.label + " · " + t.render} priority />
          )}
        </div>
        {points.map(([a, b], n) => (
          <button
            key={n}
            className="pin"
            style={{ left: a + pan[0] + "%", top: b + pan[1] + "%" }}
            hidden={zoom > 1 && (i !== n || pan[0] !== 0 || pan[1] !== 0)}
            onClick={() => focus(n, 2)}
            aria-label={labels[n]}
            aria-pressed={i === n}
          >
            <Icon name="plus" size={16} />
          </button>
        ))}
        <button className="overview" onClick={() => expand(!full)}>
          {full ? t.close : t.expand}
        </button>
        <div className="zoom">
          <button
            aria-label={t.out}
            disabled={zoom === 1}
            onClick={() => focus(i, zoom - 0.5)}
          >
            <Icon name="minus" />
          </button>
          <button
            aria-label={zoom * 100 + "% · " + t.reset}
            onClick={() => focus(0, 1)}
          >
            {zoom * 100}%
          </button>
          <button
            aria-label={t.zoom}
            disabled={zoom >= 3}
            onClick={() => focus(i, zoom + 0.5)}
          >
            <Icon name="plus" />
          </button>
        </div>
      </div>
      <small>{diagram ? t.schematic : t.render}</small>
      <div className="parts">
        {labels.map((l, n) => (
          <button key={n} aria-pressed={i === n} onClick={() => focus(n, 2)}>
            {l}
          </button>
        ))}
      </div>
      {diagram && (
        <div aria-live="polite">
          <p>{t["desc" + i]}</p>
        </div>
      )}
    </Box>
  );
}
export function Anatomy() {
  const { t, base, item } = useSite();
  return (
    <section className="pale">
      <div className="wrap section split anatomy">
        <div>
          <h2>{t.anatomy}</h2>
          <p>{t.modelNote}</p>
          <Link style="text" href={base + familyPath(item?.family ?? 0)}>
            {item?.family === 2 ? t.c2 : t.c0}
          </Link>
        </div>
        <Lab>
          <Viewer
            diagram
            labels={parts.map((_, i) => t["part" + i])}
            points={parts}
          />
        </Lab>
      </div>
    </section>
  );
}
