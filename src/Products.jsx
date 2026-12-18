import React, { useState, useEffect, useRef } from "react";
import { useSite, Link, Icon } from "./shared";
import { families, familyPath } from "./routes";
import { Viewer } from "./Explore";
const zone = (p) => (p.slug === "gunes-qirici-sistemleri" ? 6 : p.family);
const fact = (p, k, t) => (p.facts[k] === true ? t[k + "Value"] : p.facts[k]);
export function Products({ items, selected, toggle }) {
  const { t } = useSite();
  return (
    <ul className="rows">
      {items.map((p) => {
        const key = Object.keys(p.facts)[0],
          checked = selected?.includes(p);
        return (
          <li key={p.id}>
            <a href={p.href}>
              <strong>{p.label}</strong>
              <span>{t["c" + p.family]}</span>
              <span>{key ? t[key] + " · " + fact(p, key, t) : t.noSpec}</span>
              <Icon name="up" />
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
  const { t } = useSite();
  const common = selected[0].approved.filter((k) =>
    selected.every((p) => p.approved.includes(k) && p.facts[k]),
  );
  return (
    <section className="comparison">
      <h2>{t.comparison}</h2>
      <div className="parts">
        {selected.map((p) => (
          <button key={p.id} onClick={() => toggle(p)}>
            {p.label}
            <Icon name="close" size={16} />
          </button>
        ))}
      </div>
      {selected.length === 1 ? (
        <p>{t.choose}</p>
      ) : (
        <>
          <div
            className="table"
            tabIndex={0}
            role="region"
            aria-label={t.comparison}
          >
            <table>
              <thead>
                <tr>
                  <th>{t.product}</th>
                  {selected.map((p) => (
                    <th key={p.id}>
                      <a href={p.href}>{p.label}</a>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {["category", "applications", ...common].map((k) => (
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
          {!common.length && <p>{t.unverified}</p>}
        </>
      )}
    </section>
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
    const ids = params.getAll("compare");
    set(items.filter((p) => ids.includes(p.id)).slice(0, 3));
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
                  location.assign(base + familyPath(n) + ("?zone=" + i));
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
const views = [
  [
    [
      [35, 45],
      [63, 68],
      [81, 26],
    ],
    ["part0", "part1", "part2"],
  ],
  [
    [
      [54, 52],
      [72, 58],
    ],
    ["c1", "part2"],
  ],
  [
    [
      [53, 61],
      [32, 50],
    ],
    ["z2", "part2"],
  ],
  [
    [
      [67, 45],
      [46, 50],
    ],
    ["c3", "part2"],
  ],
];
export function Product() {
  const { item: p, t, base, items } = useSite();
  const [points, keys] = views[p.family];
  return (
    <div className="wrap product">
      <div className="split">
        <Viewer
          image={"family" + p.family}
          points={points}
          labels={keys.map((k) => t[k])}
        />
        <div>
          <h2>{t.spec}</h2>
          <p>{t[p.id]}</p>
          <p>
            {t["c" + p.family]} · {t["z" + zone(p)]}
          </p>
          {Object.keys(p.facts).length ? (
            <>
              <dl>
                {Object.keys(p.facts).map((k) => (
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
          <p>{t.noDocs}</p>
          <Link href={base + "/contact?product=" + p.id}>{t.quote}</Link>
          <div>
            <Link href={base + "/technical"} style="text">
              {t.technical}
            </Link>
          </div>
        </div>
      </div>
      <section className="section">
        <h2>{t.related}</h2>
        <Products
          items={items.filter((v) => v.family === p.family && p !== v)}
        />
        <small>{t.source}</small>
      </section>
    </div>
  );
}
