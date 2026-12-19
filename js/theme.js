/**
 * Minimal UI script for:
 * 1. Accessible light/dark theme toggle (persisted in localStorage, defaults to system preference)
 * 2. Accessible mobile navigation menu toggle (keeps aria-expanded & aria-label in sync)
 */
(function () {
  "use strict";

  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const menuBtn = document.getElementById("menu-toggle");
  const nav = document.querySelector(".primary-nav");
  const colorSchemeMedia = window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;

  function getSavedTheme() {
    try {
      const value = localStorage.getItem("theme");
      return value === "dark" || value === "light" ? value : null;
    } catch (e) {
      return null;
    }
  }

  function getCurrentTheme() {
    const attr = root.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") {
      return attr;
    }
    return colorSchemeMedia && colorSchemeMedia.matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      const isDark = theme === "dark";
      themeBtn.setAttribute("aria-pressed", String(isDark));
      themeBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  // Sync button state with the theme already applied before first paint
  applyTheme(getCurrentTheme());

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = getCurrentTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        // Ignore storage errors in private/restricted contexts
      }
    });
  }

  // Follow OS theme changes only when the user has not chosen a manual override
  if (colorSchemeMedia) {
    const handleSystemChange = (event) => {
      if (!getSavedTheme()) {
        applyTheme(event.matches ? "dark" : "light");
      }
    };
    if (typeof colorSchemeMedia.addEventListener === "function") {
      colorSchemeMedia.addEventListener("change", handleSystemChange);
    } else if (typeof colorSchemeMedia.addListener === "function") {
      colorSchemeMedia.addListener(handleSystemChange);
    }
  }

  // Mobile navigation toggle
  function setMenuOpen(isOpen) {
    if (!menuBtn || !nav) {
      return;
    }
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    nav.classList.toggle("is-open", isOpen);
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    // Close menu with Escape key for keyboard accessibility
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });

    // Close mobile menu when crossing tablet/desktop breakpoint
    const desktopMedia = window.matchMedia
      ? window.matchMedia("(min-width: 768px)")
      : null;
    if (desktopMedia) {
      const handleDesktopChange = (event) => {
        if (event.matches) {
          setMenuOpen(false);
        }
      };
      if (typeof desktopMedia.addEventListener === "function") {
        desktopMedia.addEventListener("change", handleDesktopChange);
      } else if (typeof desktopMedia.addListener === "function") {
        desktopMedia.addListener(handleDesktopChange);
      }
    }
  }
})();
