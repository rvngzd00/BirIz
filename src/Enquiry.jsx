import React, { useEffect, useRef, useState } from "react";
import { useSite, Photo, SystemMark } from "./shared";
import { families } from "./routes";
import { Channels, MapPanel, email, whatsapp } from "./Channels";

const types = ["residential", "commercial", "office", "facade", "other"];
const steps = ["type", "products", "message", "contact", "review"];

export function Enquiry() {
  const { t, items, lang } = useSite();
  const [step, go] = useState(0),
    [form, set] = useState({
      type: "",
      family: "",
      product: "",
      width: "",
      height: "",
      message: "",
      name: "",
      method: "",
    });
  const [error, warn] = useState(""),
    [status, report] = useState("");
  const heading = useRef(),
    box = useRef();
  const product = items.find((p) => p.id === form.product);
  const group = form.family === "" ? -1 : +form.family;
  const dimensions =
    group >= 0 && group < 4 && product?.slug !== "gunes-qirici-sistemleri";
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const p = items.find((i) => i.id === params.get("product"));
    const family = p?.family ?? families.indexOf(params.get("family"));
    if (family !== -1)
      set((f) => ({ ...f, family: String(family), product: p?.id || "" }));
  }, []);
  function update(patch) {
    set((f) => ({ ...f, ...patch }));
    warn("");
    report("");
  }
  function field(name) {
    return {
      name,
      value: form[name],
      onChange: (e) => update({ [name]: e.target.value }),
    };
  }
  const lines = [
    ["type", t[form.type]],
    ["category", t["c" + group]],
    ["product", product && product.label + " (" + product.id + ")"],
    ["width", dimensions && form.width],
    ["height", dimensions && form.height],
    ["message", form.message.trim()],
    ["name", form.name.trim()],
    ["method", form.method.trim()],
  ].filter(([, v]) => v);
  const message = [t.inquiry, ...lines.map(([k, v]) => t[k] + " — " + v)].join(
    "\n",
  );
  const subject =
    "BİRİZ · " + t.quote + " · " + (product?.label || t["c" + group]);
  const mail =
    "mailto:" +
    email +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(message);
  function change(n) {
    warn("");
    report("");
    go(n);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      box.current?.scrollIntoView({ block: "start" });
    });
  }
  function next(e) {
    e.preventDefault();
    if (step === 4) return;
    if (step === 2 && !form.message.trim()) return warn(t.required);
    if (step === 3) {
      if (!form.name.trim()) return warn(t.required);
      const method = form.method.trim();
      if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(method) &&
        !(
          /^\+?[0-9() .-]+$/.test(method) &&
          /^\d{7,15}$/.test(method.replace(/\D/g, ""))
        )
      )
        return warn(t.invalid);
    }
    change(step + 1);
  }
  function save() {
    try {
      const url = URL.createObjectURL(
        new Blob([subject + "\n" + message], {
          type: "text/plain;charset=utf-8",
        }),
      );
      const a = document.createElement("a");
      a.href = url;
      a.download = "BIRIZ-" + lang + ".txt";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      report(t.saved);
    } catch {
      warn(t.retry);
    }
  }
  return (
    <>
      <div className="wrap split contact">
        <aside>
          <div className="kicker">BİRİZ</div>
          <h2>{t.brief}</h2>
          <p>{t.notice}</p>
          <Channels />
          {group >= 0 && (
            <div className="chosen" key={form.product + group}>
              {product ? (
                <Photo name={product.slug + "-thumb"} />
              ) : (
                <SystemMark index={group} />
              )}
              <div>
                {t["c" + group]}
                <h3>{product?.label}</h3>
              </div>
            </div>
          )}
        </aside>
        <form
          onSubmit={next}
          ref={box}
          method="dialog"
          onInvalid={(e) => {
            warn(
              e.target.validity.rangeUnderflow || e.target.validity.stepMismatch
                ? t.dimensionError
                : t.required,
            );
          }}
        >
          <div className="progress">
            <span>
              {step + 1} / {steps.length}
            </span>
            {steps.map((key, i) => (
              <i key={key} className={i <= step ? "passed" : ""} />
            ))}
          </div>
          <fieldset key={step}>
            <legend ref={heading} tabIndex={-1}>
              {t[steps[step]]}
            </legend>
            {step === 0 && (
              <div className="types">
                {types.map((key) => (
                  <label key={key}>
                    <input
                      name="type"
                      required
                      type="radio"
                      value={key}
                      checked={form.type === key}
                      onChange={() => update({ type: key })}
                    />
                    {t[key]}
                  </label>
                ))}
              </div>
            )}
            {step === 1 && (
              <>
                <label>
                  {t.category}
                  <select
                    required
                    value={form.family}
                    onChange={(e) =>
                      update({
                        family: e.target.value,
                        product: "",
                        width: "",
                        height: "",
                      })
                    }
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
                {group < 4 ? (
                  <label>
                    {t.product}
                    <select disabled={group < 0} {...field("product")}>
                      <option value="">{t.optional}</option>
                      {items
                        .filter((p) => p.family === group)
                        .map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.label}
                          </option>
                        ))}
                    </select>
                  </label>
                ) : (
                  <small>{t.empty}</small>
                )}
              </>
            )}
            {step === 2 && (
              <>
                {dimensions && (
                  <>
                    <small>{t.optional}</small>
                    <div className="dims">
                      {["width", "height"].map((k) => (
                        <label key={k}>
                          {t[k]}
                          <input
                            {...field(k)}
                            type="number"
                            inputMode="numeric"
                            min="1"
                            step="1"
                          />
                        </label>
                      ))}
                    </div>
                  </>
                )}
                <label>
                  {t.message}
                  <textarea
                    {...field("message")}
                    rows="5"
                    maxLength="3000"
                    required
                  />
                </label>
              </>
            )}
            {step === 3 && (
              <>
                <label>
                  {t.name}
                  <input
                    {...field("name")}
                    required
                    autoComplete="name"
                    maxLength="140"
                  />
                </label>
                <label>
                  {t.method}
                  <input
                    {...field("method")}
                    required
                    maxLength="150"
                    aria-describedby="validation"
                  />
                </label>
              </>
            )}
            {step === 4 && (
              <>
                <dl>
                  {lines.map(([k, v]) => (
                    <div key={k}>
                      <dt>{t[k]}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                {mail.length < 2000 ? (
                  <a className="button gold" href={mail}>
                    {t.compose}
                  </a>
                ) : (
                  <p>{t.longMail}</p>
                )}
                {whatsapp && (
                  <a
                    className="button"
                    rel="noreferrer"
                    target="_blank"
                    href={whatsapp + "?text=" + encodeURIComponent(message)}
                  >
                    WhatsApp
                  </a>
                )}
                <button type="button" className="button" onClick={save}>
                  {t.save}
                </button>
                <small role="status">{status}</small>
              </>
            )}
          </fieldset>
          <div role="alert" id="validation">
            {error}
          </div>
          <div className="stepNav">
            {step !== 0 && (
              <button
                type="button"
                className="button text"
                onClick={() => change(step - 1)}
              >
                {t.previous}
              </button>
            )}
            {step < 4 && (
              <button className="button gold advance" type="submit">
                {step === 3 ? t.review : t.continue}
              </button>
            )}
          </div>
        </form>
      </div>
      <MapPanel />
    </>
  );
}
