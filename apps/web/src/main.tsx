import React from "react";
import ReactDOM from "react-dom/client";
import "katex/dist/katex.min.css";
import { PLAYER_STYLES } from "@lad/player";
import "./app.css";
import { App } from "./App.js";

// Inject shared player design tokens & template CSS once into document head
const styleTag = document.createElement("style");
styleTag.id = "lad-player-styles";
styleTag.textContent = PLAYER_STYLES;
document.head.appendChild(styleTag);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
