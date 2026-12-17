import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./cv.css";
import CvPage from "./CvPage.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CvPage />
  </StrictMode>,
);
