import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ResiduosProvider } from "./context/ResiduosContext";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ResiduosProvider>
        <App />
      </ResiduosProvider>
    </BrowserRouter>
  </React.StrictMode>
);
