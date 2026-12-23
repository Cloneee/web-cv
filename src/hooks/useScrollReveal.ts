import { useEffect } from "react";

const STAGGER_MS = 90;

// Hides only what is still below the viewport, so prerendered content never flashes
// and stays visible without JavaScript.
export function useScrollReveal() {
  useEffect(() => {
    const pending = [...document.querySelectorAll<HTMLElement>(".reveal")].filter(
      (element) => element.getBoundingClientRect().top >= window.innerHeight,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, index) => {
            const element = entry.target as HTMLElement;
            element.style.setProperty("--reveal-delay", `${index * STAGGER_MS}ms`);
            element.dataset.reveal = "shown";
            observer.unobserve(element);
          });
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    for (const element of pending) {
      element.dataset.reveal = "pending";
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of pending) {
        delete element.dataset.reveal;
      }
    };
  }, []);
}
