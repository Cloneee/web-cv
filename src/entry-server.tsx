import { renderToString } from "react-dom/server";
import App from "./App.tsx";
import CvPage from "./cv/CvPage.tsx";
import FieldTracingPage from "./case-studies/FieldTracingPage.tsx";
import NotFoundPage from "./not-found/NotFoundPage.tsx";

export const PAGE_RENDERERS: Record<string, () => string> = {
  "index.html": () => renderToString(<App />),
  "cv/index.html": () => renderToString(<CvPage />),
  "case-studies/field-tracing/index.html": () => renderToString(<FieldTracingPage />),
  "404.html": () => renderToString(<NotFoundPage />),
};
