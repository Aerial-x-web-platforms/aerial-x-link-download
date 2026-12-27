(() => {
  "use strict";
  const config = window.AERIAL_X_RELEASE_CONFIG || {};
  const statusTitle = document.getElementById("install-status-title");
  const statusText = document.getElementById("install-status");
  const detail = document.getElementById("install-detail");
  const progress = document.getElementById("install-progress");
  const setStatus = (title, message, state = "idle") => {
    if (statusTitle) statusTitle.textContent = title;
    if (statusText) statusText.textContent = message;
    if (progress) {
      progress.hidden = state !== "processing";
      progress.classList.toggle("is-active", state === "processing");
    }
    if (detail) detail.dataset.state = state;
  };
  const hasGrant = location.hash.startsWith("#grant=");
  if (!hasGrant) {
    setStatus(
      "Waiting for an authorized installation request",
      "Scan the AERIAL X LINK installation QR from the desktop Companion Workspace. The main AERIAL X website handles account creation, password recovery and authentication before redirecting here."
    );
    return;
  }

  // Fragments are not transmitted in HTTP requests or referrers. Remove the
  // one-use token from the visible URL and browser history before network work.
  const suppliedGrant = location.hash.slice("#grant=".length);
  try { history.replaceState(history.state, "", location.pathname + location.search); } catch (_) {}
  if (!/^[A-Za-z0-9_-]{32,256}$/.test(suppliedGrant)) {
    setStatus("Installation authorization is invalid", "The installation request could not be verified. Restart by scanning the LINK installation QR in Companion Workspace.");
    return;
  }

  const apiBase = typeof config.apiBase === "string" ? config.apiBase.trim().replace(/\/+$/, "") : "";
  let apiUrl;
  try {
    apiUrl = new URL(apiBase);
    if (apiUrl.protocol !== "https:" || !apiUrl.hostname || apiUrl.username || apiUrl.password ||
        apiUrl.pathname !== "/" || apiUrl.search || apiUrl.hash) throw new Error("API_ORIGIN_REJECTED");
  } catch (_) {
    setStatus("Secure release processing is not connected",
      "A valid installation request arrived, but the protected HTTPS release service is not configured for this public site yet. No APK is exposed here. Return to the main AERIAL X website and retry after release service activation.");
    return;
  }

  async function redeem() {
    setStatus("Processing secure installation authorization", "Checking the one-use grant with the protected AERIAL X release service. Keep this page open while the request is verified.", "processing");
    try {
      const response = await fetch(new URL("/v1/grants/redeem", apiUrl.origin).toString(), {
        method: "POST",
        headers: {"Accept": "application/vnd.android.package-archive", "Content-Type": "application/json"},
        body: JSON.stringify({grant_token: suppliedGrant}),
        cache: "no-store",
        credentials: "omit",
        mode: "cors",
        redirect: "error",
        referrerPolicy: "no-referrer"
      });
      if (!response.ok) {
        const messages = {
          403: "This account or installation request is not approved for the current release.",
          404: "This installation authorization is invalid or unavailable.",
          409: "This installation authorization has already been used.",
          410: "This installation authorization has expired. Restart from Companion Workspace.",
          503: "The protected release is not currently available."
        };
        throw new Error(messages[response.status] || "The protected release service could not complete this request.");
      }
      const mime = (response.headers.get("content-type") || "").toLowerCase();
      if (!mime.includes("application/vnd.android.package-archive")) {
        throw new Error("The protected service did not return a verified Android package.");
      }
      const blob = await response.blob();
      if (!blob.size) throw new Error("The protected Android package was empty.");
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = "AERIAL_X_LINK.apk";
      link.rel = "noopener";
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
      setStatus("Release authorized · download started", "The protected service accepted the one-use grant and delivered the Android package. Verify the release information and package integrity before installation.", "success");
      if (detail) detail.textContent = "The grant has been consumed and cannot be reused.";
    } catch (error) {
      const message = String(error && error.message ? error.message : "INSTALLATION_PROCESSING_FAILED");
      setStatus("Installation could not be completed", message + " Return to Companion Workspace and restart the AERIAL X LINK installation flow.", "error");
    }
  }
  redeem();
})();