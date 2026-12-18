import React from "react";
import { hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "@fontsource-variable/manrope";
import "./style.css";
hydrateRoot(
  document.getElementById("root"),
  <App path={document.documentElement.dataset.path} />,
);
