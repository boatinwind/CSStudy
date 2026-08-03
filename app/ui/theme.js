const THEME_KEY = "cyberstudy:theme";
const THEMES = new Set(["light", "dark"]);

export function normalizeTheme(value) {
  return THEMES.has(value) ? value : "light";
}

export function getInitialTheme(storage = globalThis.localStorage, matchMedia = globalThis.matchMedia) {
  try {
    const stored = storage?.getItem(THEME_KEY);
    if (THEMES.has(stored)) return stored;
  } catch {
    // A blocked storage implementation should not prevent the page from rendering.
  }
  try {
    return matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function applyTheme(theme, root = globalThis.document?.documentElement) {
  const nextTheme = normalizeTheme(theme);
  if (!root) return nextTheme;
  root.dataset.theme = nextTheme;
  root.style.colorScheme = nextTheme;
  const toggle = root.querySelector?.("#theme-toggle");
  if (toggle) {
    toggle.setAttribute("aria-pressed", String(nextTheme === "dark"));
    toggle.setAttribute("title", nextTheme === "dark" ? "切换到浅色主题" : "切换到深色主题");
  }
  return nextTheme;
}

export function setTheme(theme, { root = globalThis.document?.documentElement, storage = globalThis.localStorage } = {}) {
  const nextTheme = applyTheme(theme, root);
  try {
    storage?.setItem(THEME_KEY, nextTheme);
  } catch {
    // Theme preference is optional; the current page theme remains applied.
  }
  return nextTheme;
}

export function toggleTheme(theme) {
  return normalizeTheme(theme) === "dark" ? "light" : "dark";
}

export { THEME_KEY };
