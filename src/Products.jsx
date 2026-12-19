import React, { useState, useEffect, useRef } from "react";
import { useSite, Link, Icon, Photo, SystemMark } from "./shared";
import { families, familyPath } from "./routes";
import { Viewer, Anatomy } from "./Explore";
const zone = (p) => (p.slug === "gunes-qirici-sistemleri" ? 6 : p.family);
const specs = (p) => ({ ...p.observations, ...p.facts });
function fact(p, k, t) {
  const v = specs(p)[k];
  return v === true
    ? t[k + "Value"]
    : k === "opening" && v
      ? t[v]
      : v || t.noData;
}
function Thumb({ p }) {
  return (
    <span className="thumb">
      <Photo name={p.slug + "-thumb"} alt="" />
    </span>
  );
}
export function Products({ items, selected, toggle }) {
  const { t } = useSite();
  return (
    <ul className="rows">
      {items.map((p) => {
        const checked = selected?.includes(p);
        const key = Object.keys(specs(p))[0];
        return (
          <li key={p.id}>
            <a href={p.href}>
              <Thumb p={p} />
              <div className="identity">
                <small>{t["c" + p.family]}</small>
                <strong>{p.label}</strong>
                {key && (
                  <span>
                    {t[key]} · {fact(p, key, t)}
                  </span>
                )}
              </div>
              <div className="rowCopy">{t[p.id]}</div>
            </a>
            {toggle && (
              <label>
                <input
                  disabled={!checked && selected.length === 3}
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(p)}
                />
                {t.compare}
                <span className="sr"> {p.label}</span>
              </label>
            )}
          </li>
        );
      })}
    </ul>
  );
}
function Compare({ selected, toggle }) {
  const { t } = useSite(),
    ref = useRef();
  const keys = [...new Set(selected.flatMap((p) => Object.keys(specs(p))))];
  return (
    <>
      <div className="tray">
        <div>
          {selected.map((p) => (
            <button
              key={p.id}
              onClick={() => toggle(p)}
              aria-label={t.close + " " + p.label}
            >
              {p.label}
              <Icon name="close" size={16} />
            </button>
          ))}
        </div>
        <button className="button gold" onClick={() => ref.current.showModal()}>
          {t.compare} · {selected.length}/3
        </button>
      </div>
      <dialog
        ref={ref}
        className="comparison"
        aria-labelledby="compareTitle"
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div>
          <div className="heading">
            <h2 id="compareTitle">{t.comparison}</h2>
            <button aria-label={t.close} onClick={() => ref.current.close()}>
              <Icon name="close" />
            </button>
          </div>
          {selected.length === 1 ? (
            <p>{t.choose}</p>
          ) : (
            <>
              <p>{t.source}</p>
              <div
                className="table"
                tabIndex={0}
                role="region"
                aria-label={t.comparison}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope="col">{t.product}</th>
                      {selected.map((p) => (
                        <th key={p.id} scope="col">
                          <a href={p.href}>
                            <Thumb p={p} />
                            {p.label}
                          </a>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {["category", "applications", ...keys].map((k) => (
                      <tr key={k}>
                        <th scope="row">{t[k]}</th>
                        {selected.map((p) => (
                          <td key={p.id}>
                            {k === "category"
                              ? t["c" + p.family]
                              : k === "applications"
                                ? t["z" + zone(p)]
                                : fact(p, k, t)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {!keys.length && <p>{t.unverified}</p>}
            </>
          )}
          <div className="parts">
            {selected.map((p) => (
              <button key={p.id} onClick={() => toggle(p)}>
                {p.label}
                <Icon name="close" size={16} />
              </button>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
const norm = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[ı]/g, "i")
    .replace(/[^\p{L}\d]/gu, "");
export function Catalogue() {
  const { t, items, base, family } = useSite();
  const [query, search] = useState(""),
    [group, filter] = useState(family),
    [selected, set] = useState([]),
    [use, guide] = useState(-1);
  const field = useRef(),
    [loaded, ready] = useState(false);
  useEffect(() => {
    if (location.hash === "#search") field.current.focus();
    const params = new URLSearchParams(location.search);
    search(params.get("q") || "");
    const category = families.indexOf(params.get("family"));
    if (family === -1) filter(category);
    const ids = [...new Set(params.getAll("compare"))];
    set(
      ids
        .map((id) => items.find((p) => p.id === id))
        .filter(Boolean)
        .slice(0, 3),
    );
    const z = Number(params.get("zone") ?? -1);
    if (
      Number.isInteger(z) &&
      z >= 0 &&
      z <= 6 &&
      (z === 6 ? 1 : z) === (family === -1 ? category : family)
    )
      guide(z);
    ready(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (group !== -1 && family === -1) params.set("family", families[group]);
    if (use !== -1) params.set("zone", use);
    selected.forEach((p) => params.append("compare", p.id));
    history.replaceState(
      null,
      "",
      location.pathname + (params.size ? "?" + params : "") + location.hash,
    );
    window.dispatchEvent(new Event("cataloguechange"));
  }, [loaded, query, group, use, selected, family]);
  function toggle(p) {
    set(
      selected.includes(p) ? selected.filter((v) => v !== p) : [...selected, p],
    );
  }
  const matches = items.filter(
    (p) =>
      (group === -1 || group === p.family) &&
      norm(
        [p.name, p.label, t["c" + p.family], t["z" + zone(p)]].join(" "),
      ).includes(norm(query)) &&
      (use === -1 || zone(p) === use),
  );
  function apply(n) {
    if (family !== -1 && n !== family) {
      const params = new URLSearchParams(location.search);
      params.delete("zone");
      const q = params.size ? "?" + params : "";
      location.assign(base + (n === -1 ? "/products" : familyPath(n)) + q);
      return;
    }
    filter(n);
    guide(-1);
  }
  function reset() {
    search("");
    filter(family);
    guide(-1);
  }
  return (
    <div className="wrap catalog">
      <div className="rail">
        {families.map((key, i) => (
          <button
            key={key}
            aria-pressed={i === group}
            onClick={() => apply(i === group ? -1 : i)}
          >
            <SystemMark index={i} />
            {t["c" + i]}
          </button>
        ))}
      </div>
      <div className="filters">
        <label>
          {t.search}
          <div className="input">
            <Icon name="search" />
            <input
              ref={field}
              id="search"
              type="search"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </div>
        </label>
        <label>
          {t.category}
          <select
            value={group}
            onChange={(e) => {
              apply(+e.target.value);
            }}
          >
            <option value="-1">{t.all}</option>
            {families.map((f, i) => (
              <option value={i} key={f}>
                {t["c" + i]} ({items.filter((p) => p.family === i).length})
              </option>
            ))}
          </select>
        </label>
        <button onClick={reset}>{t.reset}</button>
      </div>
      <details open={use !== -1 || undefined}>
        <summary>{t.finder}</summary>
        <p>{t.question}</p>
        <div className="parts">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <button
              key={i}
              aria-pressed={use === i}
              onClick={() => {
                const n = i === 6 ? 1 : i;
                if (family !== -1 && family !== n) {
                  const params = new URLSearchParams(location.search);
                  params.delete("q");
                  params.set("zone", i);
                  location.assign(base + familyPath(n) + "?" + params);
                  return;
                }
                guide(i);
                filter(n);
                search("");
              }}
            >
              {t["z" + i]}
            </button>
          ))}
        </div>
        <small>{t.guidance}</small>
      </details>
      {group !== -1 && (
        <Link href={base + familyPath(group)} style="text">
          {t["c" + group]}
        </Link>
      )}
      {selected.length > 0 && <Compare selected={selected} toggle={toggle} />}
      <p role="status">
        {t.results} · {matches.length}
      </p>
      {matches.length ? (
        <>
          <Products items={matches} selected={selected} toggle={toggle} />
          <p className="hint">{t.source}</p>
        </>
      ) : (
        <div className="empty">
          <h2>{group >= 4 ? t.empty : t.none}</h2>
          {group >= 4 && (
            <Link href={base + "/contact?family=" + families[group]}>
              {t.brief}
            </Link>
          )}{" "}
          <Link style="text" href={base + "/products"}>
            {t.all}
          </Link>
        </div>
      )}
    </div>
  );
}
// Normalised image coordinates for each legacy render, independent of CAD dimensions.
const points = {
  "bm-83": [
    [28, 53],
    [74, 68],
  ],
  "bm-72": [
    [28, 53],
    [74, 75],
  ],
  "bm-66": [
    [29, 52],
    [77, 68],
  ],
  "bm-55": [
    [29, 52],
    [77, 68],
  ],
  "bm-60": [
    [29, 52],
    [77, 78],
  ],
  "es-45-ey-45": [
    [32, 53],
    [76, 68],
  ],
  "v-60": [
    [30, 50],
    [74, 67],
  ],
  "smartness-37": [
    [34, 54],
    [74, 67],
  ],
  "gunes-qirici-sistemleri": [
    [26, 51],
    [45, 21],
  ],
  "bk-77": [
    [25, 52],
    [61, 69],
  ],
  "bs-66": [
    [36, 52],
    [76, 63],
  ],
  "s-4000": [
    [33, 56],
    [77, 68],
  ],
  "maestro-60": [
    [49, 52],
    [66, 72],
  ],
  "maestro-89": [
    [38, 66],
    [74, 71],
  ],
  "maestro-120": [
    [43, 55],
    [79, 76],
  ],
  bob: [
    [49, 48],
    [50, 21],
  ],
  bpk: [
    [42, 46],
    [45, 17],
  ],
  bzb: [
    [35, 57],
    [78, 78],
  ],
};
export function Product() {
  const { item: p, t, base, items } = useSite();
  const keys = ["joint", "detail"];
  return (
    <>
      <div className="wrap product">
        <div className="split">
          <Viewer
            image={p.slug}
            points={
              points[p.slug] || [
                [44, 49],
                [68, 52],
              ]
            }
            labels={keys.map((k) => t[k])}
          />
          <div>
            <h2>{t.spec}</h2>
            <p>{t[p.id]}</p>
            <p>
              {t["c" + p.family]} · {t["z" + zone(p)]}
            </p>
            {Object.keys(specs(p)).length ? (
              <>
                <dl>
                  {Object.keys(specs(p)).map((k) => (
                    <div key={k}>
                      <dt>{t[k]}</dt>
                      <dd>{fact(p, k, t)}</dd>
                    </div>
                  ))}
                </dl>
                <small>{t.source}</small>
              </>
            ) : (
              <p>{t.noSpec}</p>
            )}
            <small>{t.noDocs}</small>
            <Link
              style="gold"
              icon="brief"
              href={base + "/contact?product=" + p.id}
            >
              {t.quote}
            </Link>
            <div>
              <Link href={base + "/technical"} style="text">
                {t.technical}
              </Link>
            </div>
          </div>
        </div>
      </div>
      {(p.family === 0 || p.slug === "s-4000") && <Anatomy />}
      <div className="wrap product">
        <section className="section">
          <h2>{t.related}</h2>
          <Products
            items={items.filter((v) => v.family === p.family && p !== v)}
          />
          <small>{t.source}</small>
        </section>
      </div>
    </>
  );
}
