(() => {
  "use strict";
  const badge = document.getElementById("release-account-status");
  const value = document.getElementById("release-account-status-value");
  const message = document.getElementById("release-account-status-text");
  if (!badge || !value || !message) return;

  const setState = (state, label, detail) => {
    badge.dataset.state = state;
    value.textContent = label;
    // Keep one consistent public status banner; detailed session state stays hidden.
    message.textContent = "Private release — login + verification required to download.";
  };
  const installFlow = new URLSearchParams(location.search).get("install") === "link";
  setState("checking", "Checking…", installFlow
    ? "Authenticating your AERIAL X account session…"
    : "Checking whether an AERIAL X session is available…");

  const config = window.AERIAL_X_WEB_CONFIG || {};
  const raw = typeof config.apiBase === "string" ? config.apiBase.trim().replace(/\/+$/, "") : "";
  if (!raw) {
    const detail = "Account authentication is not connected on this public site yet. The release catalogue is available; protected access stays locked.";
    if (installFlow) {
      window.setTimeout(() => setState("unavailable", "Not verified", detail), 650);
    } else {
      setState("unavailable", "Not verified", detail);
    }
    return;
  }

  let base;
  try {
    base = new URL(raw);
    if (base.protocol !== "https:" || base.pathname !== "/" || base.search || base.hash || base.username || base.password) {
      throw new Error("API_ORIGIN_REJECTED");
    }
  } catch (_) {
    setState("unavailable", "Not verified", "The configured identity service is not a valid approved HTTPS origin. Protected access stays locked.");
    return;
  }

  const endpoint = new URL("/v1/web/session", base);
  fetch(endpoint.href, {
    method: "GET",
    mode: "cors",
    credentials: "include",
    cache: "no-store",
    redirect: "error",
    referrerPolicy: "no-referrer",
    headers: { "Accept": "application/json" }
  }).then(async (response) => {
    if (!response.ok) throw new Error(response.status === 401 ? "NO_ACTIVE_SESSION" : "SESSION_CHECK_FAILED");
    const payload = await response.json();
    const session = payload && payload.session ? payload.session : payload;
    const accountId = session && (session.account_id || session.canonical_account_id);
    if (typeof accountId !== "string" || accountId.length < 8) throw new Error("SESSION_NOT_CONFIRMED");
    setState("authenticated", "Authenticated", "The identity service confirmed this AERIAL X account. Download access still requires separate release entitlement approval.");
  }).catch((error) => {
    const noSession = error && error.message === "NO_ACTIVE_SESSION";
    setState(noSession ? "unauthenticated" : "unavailable",
      noSession ? "No active session" : "Not verified",
      noSession
        ? "No shared authenticated session was confirmed on this browser. Protected release access remains locked."
        : "The identity service could not confirm an authenticated account. Protected release access remains locked.");
  });
})();