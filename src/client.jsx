import React from "react";
import { hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "@fontsource-variable/onest";
import "@fontsource-variable/inter";
import "./style.css";
import "./catalogue.css";
hydrateRoot(
  document.getElementById("root"),
  <App path={document.documentElement.dataset.path} />,
);

const motion = matchMedia("(prefers-reduced-motion: reduce)");
if (!motion.matches && "IntersectionObserver" in window) {
  const sections = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries)
        if (isIntersecting) {
          if (!motion.matches) target.classList.add("revealed");
          sections.unobserve(target);
        }
    },
    { rootMargin: "0px 0px -3%" },
  );
  document
    .querySelectorAll(
      ".section h2,.families a,.gallery a,.collage,.rows li,.band h2,.model,.viewer",
    )
    .forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) {
        sections.observe(el);
      }
    });
}
