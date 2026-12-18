import { renderToString } from "react-dom/server";
import App from "./App.tsx";
import CvPage from "./cv/CvPage.tsx";

export const PAGE_RENDERERS: Record<string, () => string> = {
  "index.html": () => renderToString(<App />),
  "cv/index.html": () => renderToString(<CvPage />),
};
