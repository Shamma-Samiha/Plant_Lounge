import React from "react";
import { createRoot } from "react-dom/client";
import App from "./components/app"; // importing the app component from components folder

const container = document.getElementById("app");
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}