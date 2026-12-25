import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const rootElement = document.getElementById("root");
if (!rootElement) {
  const errorElement = document.createElement("div");
  errorElement.style.padding = "24px";
  errorElement.style.fontFamily = "'IBM Plex Sans', sans-serif";
  errorElement.style.color = "#efeae0";
  errorElement.style.backgroundColor = "#151413";
  errorElement.textContent = "Could not load the portfolio. Please refresh the page.";
  document.body.appendChild(errorElement);
} else {
  createRoot(rootElement).render(<App />);
}
