import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { prefersReducedMotion } from "./motion";

// index.html sets data-theme before first paint (saved choice, else system setting).
const root = document.documentElement;
const listeners = new Set();
const getTheme = () => root.dataset.theme;

const setTheme = (theme) => {
  root.dataset.theme = theme;
  listeners.forEach((notify) => notify());
};

const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

const readSaved = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};

// Keep following the system until the visitor picks a theme themselves.
window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
  if (!readSaved()) setTheme(e.matches ? "light" : "dark");
});

export const useTheme = () => useSyncExternalStore(subscribe, getTheme);

// Switches theme, with the new one spreading out in a circle from `origin`.
export const toggleTheme = (origin) => {
  const next = getTheme() === "light" ? "dark" : "light";
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked; the theme still applies for this visit.
  }

  if (!document.startViewTransition || prefersReducedMotion()) {
    setTheme(next);
    return;
  }

  const box = origin.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  document
    .startViewTransition(() => flushSync(() => setTheme(next)))
    .ready.then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 700,
          easing: "cubic-bezier(0.6, 0, 0.2, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      )
    )
    .catch(() => {}); // a skipped transition still leaves the theme applied
};
