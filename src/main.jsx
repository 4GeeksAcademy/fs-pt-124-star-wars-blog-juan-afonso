import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { StoreProvider } from "./hooks/useGlobalReducer";
import AppRoutes from "./routes";

ReactDOM.createRoot(document.getElementById("root")).render(
  <StoreProvider>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StoreProvider>
);
