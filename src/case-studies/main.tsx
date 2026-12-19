import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "../index.css";
import FieldTracingPage from "./FieldTracingPage.tsx";

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <FieldTracingPage />
  </StrictMode>
);

if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
