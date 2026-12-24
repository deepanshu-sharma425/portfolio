import { useEffect, useState } from "react";

// `seen` latches on first approach (mount heavy content), `inView` tracks live (pause rendering).
export const useInView = (ref, rootMargin = "0px") => {
  const [state, setState] = useState({ seen: false, inView: false });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) =>
        setState((prev) => ({
          seen: prev.seen || entry.isIntersecting,
          inView: entry.isIntersecting,
        })),
      { rootMargin }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return state;
};
