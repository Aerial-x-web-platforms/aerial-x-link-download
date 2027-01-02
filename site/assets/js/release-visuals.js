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

  // Match the main AERIAL X press ripple, scoped to the Release Centre only.
  // The ripple is positioned at the actual pointer location and never captures input.
  const releaseRippleTargets = [
    ".glass-panel", ".glass-section", ".panel", ".quick-item", ".release-window",
    ".release-feature", ".pair-step", ".cap", ".step.download-step",
    ".release-photo-grid figure", ".release-video", ".release-sidebar > a",
    "button", "a.button", ".button-red", ".primary-cta"
  ].join(",");

  const releaseMotionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

  if (!releaseMotionQuery || !releaseMotionQuery.matches) {
    document.addEventListener("pointerdown", event => {
      if (event.button !== undefined && event.button !== 0) return;
      const origin = event.target;
      if (!origin || typeof origin.closest !== "function") return;
      const target = origin.closest(releaseRippleTargets);
      if (!target || target.matches("input,select,textarea,[disabled],[aria-disabled='true']")) return;

      const rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const ripple = document.createElement("span");
      ripple.className = "release-ripple";
      ripple.setAttribute("aria-hidden", "true");
      ripple.style.left = (event.clientX - rect.left) + "px";
      ripple.style.top = (event.clientY - rect.top) + "px";
      target.classList.add("release-ripple-host");
      target.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 820);
    }, {passive:true});
  }

  document.documentElement.dataset.axReleaseVisuals = "ready";
})();