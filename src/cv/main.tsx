import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./cv.css";
import CvPage from "./CvPage.tsx";

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <CvPage />
  </StrictMode>
);

// Production HTML is prerendered at build time; the dev server serves an empty root
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
