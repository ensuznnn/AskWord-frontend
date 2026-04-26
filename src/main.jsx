import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";

import App from "./App.jsx";
import "./index.css";

import AppProvider from "@/providers/AppProvider.jsx";
import { queryClient } from "@/lib/queryClient";
import ErrorBoundary from "@/shared/components/ErrorBoundary";

import { bootstrapApp } from "@/app/bootstrap";

await bootstrapApp();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AppProvider>
            <App />
          </AppProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </ErrorBoundary>
  </StrictMode>,
);
