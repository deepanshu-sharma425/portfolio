import { toggleTheme, useTheme } from "../lib/theme";

const ThemeToggle = () => {
  const isLight = useTheme() === "light";

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
      onClick={(e) => toggleTheme(e.currentTarget)}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {isLight ? (
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
          </>
        )}
      </svg>
    </button>
  );
};

export default ThemeToggle;
