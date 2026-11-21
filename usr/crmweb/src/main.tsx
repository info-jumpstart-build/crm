import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { loadConfig, setBaseUrl } from "./api/client";
import "./styles/global.css";

async function bootstrap() {
  const config = await loadConfig();
  setBaseUrl(config.apiBaseUrl);

  const rootElement = document.getElementById("root");
  if (!rootElement) throw new Error("Missing #root element in index.html");

  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>,
  );
}

bootstrap();
