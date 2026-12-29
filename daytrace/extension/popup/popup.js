const statusEl = document.getElementById("status");
const siteEl = document.getElementById("current-site");
const toggleBtn = document.getElementById("toggle-btn");

function render(enabled, currentSite) {
  statusEl.textContent = enabled ? "Tracking active" : "Tracking paused";
  toggleBtn.textContent = enabled ? "Pause Tracking" : "Resume Tracking";
  siteEl.textContent = currentSite || "No active tab";
}

async function init() {
  const { trackingEnabled = true, currentSite = "" } = await chrome.storage.local.get([
    "trackingEnabled",
    "currentSite",
  ]);
  render(trackingEnabled, currentSite);

  toggleBtn.addEventListener("click", () => {
    chrome.storage.local.get("trackingEnabled", ({ trackingEnabled: cur = true }) => {
      const next = !cur;
      chrome.runtime.sendMessage({ type: "TOGGLE_TRACKING", enabled: next }, () => {
        render(next, currentSite);
      });
    });
  });
}

init();
