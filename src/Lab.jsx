import React, { useEffect, useRef, useState } from "react";
import { useSite, Icon } from "./shared";

class SceneBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
export function Lab({ children }) {
  const { t } = useSite();
  return (
    <SceneBoundary
      fallback={
        <>
          <p role="alert">{t.failed}</p>
          {children}
        </>
      }
    >
      <Interactive>{children}</Interactive>
    </SceneBoundary>
  );
}
function Interactive({ children }) {
  const { t, item } = useSite();
  const host = useRef(),
    box = useRef(),
    view = useRef();
  const [status, set] = useState("idle"),
    [opened, open] = useState(0),
    [active, choose] = useState(-1),
    [apart, explode] = useState(false),
    [motion, spin] = useState(false),
    [full, expand] = useState(false);
  const start = status === "loading" || status === "ready";
  useEffect(() => {
    if (!start) return;
    let cancelled = false;
    function fail() {
      if (!cancelled) {
        set("failed");
        expand(false);
      }
    }
    import("./scene.js")
      .then(({ createScene }) => {
        if (cancelled) return;
        view.current = createScene(host.current, fail, spin);
        if (item?.family === 2) {
          open(2);
          view.current.reset(2);
        }
        set("ready");
      })
      .catch(fail);
    return () => {
      cancelled = true;
      view.current?.dispose();
      view.current = null;
    };
  }, [start]);
  useEffect(() => {
    if (!start) return;
    const dialog = box.current;
    if (full) dialog.showModal();
    else dialog.show();
    return () => dialog.close();
  }, [full, start]);
  function reset(mechanism = opened) {
    open(mechanism);
    explode(false);
    choose(-1);
    view.current.reset(mechanism);
  }
  function focus(i) {
    choose(i);
    view.current.focus(i);
  }
  const labels = Array.from(
    { length: opened ? 3 : 5 },
    (_, i) => t["part" + i],
  );
  if (!start)
    return (
      <div>
        {status === "failed" && <p role="alert">{t.failed}</p>}
        <button className="button gold launch" onClick={() => set("loading")}>
          {t.launch}
        </button>
        {children}
      </div>
    );
  return (
    <dialog
      ref={box}
      className={"lab " + (full ? "large" : "embedded")}
      onCancel={(e) => {
        e.preventDefault();
        expand(false);
      }}
      aria-label={t.anatomy}
    >
      <div className="labTop">
        <div className="parts">
          {[0, 1, 2].map((m) => (
            <button
              key={String(m)}
              disabled={status !== "ready"}
              aria-pressed={opened === m}
              onClick={() => reset(m)}
            >
              {[t.sectionView, t.openView, t.liftSlide][m]}
            </button>
          ))}
        </div>
        <button
          onClick={() => {
            expand(!full);
          }}
        >
          {full ? t.close : t.expand}
        </button>
      </div>
      <div ref={host} className="webgl">
        {labels.map((l, i) => (
          <button
            key={l}
            className="pin"
            disabled={status !== "ready"}
            data-part={i}
            aria-label={l}
            aria-pressed={active === i}
            onClick={() => focus(i)}
          >
            <Icon name="plus" size={14} />
          </button>
        ))}
      </div>
      {status === "loading" ? (
        <p role="status">{t.loading}</p>
      ) : (
        <>
          <div className="labTop">
            <button
              className="button gold"
              onClick={() => {
                choose(-1);
                explode(!apart);
                view.current.separate(!apart);
              }}
            >
              {opened
                ? apart
                  ? t.shut
                  : t.operate
                : apart
                  ? t.assemble
                  : t.explode}
            </button>
            <div className="zoom">
              <button aria-label={t.out} onClick={() => view.current.zoom(0.8)}>
                <Icon name="minus" />
              </button>
              <button onClick={() => reset()}>{t.reset}</button>
              <button
                aria-label={t.zoom}
                onClick={() => view.current.zoom(1.25)}
              >
                <Icon name="plus" />
              </button>
            </div>
          </div>
          <div className="parts">
            <button onClick={() => view.current.preset(true)}>{t.front}</button>
            <button onClick={() => view.current.preset(false)}>
              {t.angle}
            </button>
            <button
              aria-pressed={motion}
              onClick={() => view.current.rotate(!motion)}
            >
              {t.spin}
            </button>
          </div>
          <div className="parts">
            {labels.map((l, i) => (
              <button
                key={l}
                aria-pressed={active === i}
                onClick={() => focus(i)}
              >
                {l}
              </button>
            ))}
          </div>
          <p aria-live="polite">{active < 0 ? t.drag : t["desc" + active]}</p>
          <small>{t.schematic}</small>
          <button
            className="button text"
            onClick={() => {
              expand(false);
              set("idle");
              open(0);
              choose(-1);
              explode(false);
            }}
          >
            2D · {t.sectionView}
          </button>
        </>
      )}
    </dialog>
  );
}
