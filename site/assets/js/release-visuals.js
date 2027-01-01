(() => {
  "use strict";
  if (!location.hash) {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }

  // The page backdrop uses the checked-in release artwork; individual cards
  // receive their own three-image rotation from release-card-backgrounds.js.
  const backdrop = document.createElement("div");
  backdrop.className = "release-backdrop";
  backdrop.setAttribute("aria-hidden", "true");
  const layer = document.createElement("div");
  layer.className = "release-backdrop-layer active";
  layer.style.backgroundImage = "url('assets/images/aerialx-link-release-bg.webp')";
  backdrop.appendChild(layer);
  document.body.prepend(backdrop);

  const theme = document.getElementById("theme-toggle");
  if (theme) {
    let mode = localStorage.getItem("aerialx-link-theme") || "dark";
    const apply = () => {
      document.documentElement.dataset.theme = mode;
      theme.textContent = mode === "dark" ? "Light" : "Dark";
      theme.setAttribute("aria-label", "Switch to " + (mode === "dark" ? "light" : "dark") + " theme");
    };
    apply();
    theme.addEventListener("click", () => {
      mode = mode === "dark" ? "light" : "dark";
      localStorage.setItem("aerialx-link-theme", mode);
      apply();
    });
  }
  document.documentElement.dataset.axReleaseVisuals = "ready";
})();